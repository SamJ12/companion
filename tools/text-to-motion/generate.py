"""Text -> motion clip for Companion, on a plain CPU (runs in .github/workflows/text-to-motion.yml).

NVIDIA Kimodo (NVIDIA Open Model License) + ubaada's small Qwen3 text encoder (Apache-2.0).
Writes the same clip format as anims/*.json: rotations per standard humanoid bone, so it plays on every character.
Kimodo's skeleton rests in a clean T-pose facing +Z with her left on +X, exactly like ours, so no pose correction is needed.
"""
import argparse, json, re, sys, time

BONES = {  # ours: (theirs, our parent)
    'hips': ('Hips', None), 'spine': ('Spine1', 'hips'), 'chest': ('Spine2', 'spine'), 'upperChest': ('Chest', 'chest'),
    'neck': ('Neck1', 'upperChest'), 'head': ('Head', 'neck')}
for s, S in (('left', 'Left'), ('right', 'Right')):
    BONES.update({s + 'Shoulder': (S + 'Shoulder', 'upperChest'), s + 'UpperArm': (S + 'Arm', s + 'Shoulder'),
        s + 'LowerArm': (S + 'ForeArm', s + 'UpperArm'), s + 'Hand': (S + 'Hand', s + 'LowerArm'),
        s + 'UpperLeg': (S + 'Leg', 'hips'), s + 'LowerLeg': (S + 'Shin', s + 'UpperLeg'),
        s + 'Foot': (S + 'Foot', s + 'LowerLeg'), s + 'Toes': (S + 'ToeBase', s + 'Foot')})
FPS = 30


def active(G, J, use):
    """Frames where something happens: clips often begin or end with her just standing there."""
    import numpy as np
    v = np.abs(np.diff(J[:, use], axis=0)).sum(-1).max(-1) * FPS   # fastest joint, m/s
    v = np.convolve(np.pad(v, 2, 'edge'), np.ones(5) / 5, 'valid')
    on = np.flatnonzero(v > 0.35)
    if len(on) < FPS // 2: return 0, len(G)
    a, b = max(0, on[0] - 6), min(len(G), on[-1] + 10)
    return (a, b) if b - a >= FPS * 1.5 else (max(0, min(a, len(G) - int(FPS * 1.5))), max(b, a + int(FPS * 1.5)))


def to_clip(name, prompt, G, J, names, rest):
    """G: global rotations [T, joints, 3, 3], J: joint positions [T, joints, 3], rest: T-pose joints (hips at 0)."""
    import numpy as np
    from scipy.spatial.transform import Rotation as R
    ix = {n: i for i, n in enumerate(names)}
    a, b = active(G, J, [ix[src] for src, _ in BONES.values()])
    G, J = G[a:b], J[a:b]
    # she faces the camera: take out the overall heading of the first half second
    f = G[:FPS // 2, ix['Hips'], :, 2].mean(0)
    Y = R.from_euler('y', -np.arctan2(f[0], f[2]))
    W = {b: Y * R.from_matrix(G[:, ix[src]]) for b, (src, _) in BONES.items()}
    T = np.arange(len(G)) / FPS
    t = [round(float(x), 4) for x in T]
    tracks = []
    for b, (_, parent) in BONES.items():
        q = (W[parent].inv() * W[b] if parent else W[b]).as_quat()
        for i in range(1, len(q)):   # no sign flips between frames
            if q[i] @ q[i - 1] < 0: q[i] = -q[i]
        tracks.append({'b': b, 'p': 'q', 't': t, 'v': [round(float(x), 4) for x in q.ravel()]})
    # hips: height with 1 = standing tall; she stays on her spot (slow drift removed, sways and hops kept)
    toes = [ix[s + n] for s in ('Left', 'Right') for n in ('Foot', 'ToeBase')]
    stand = -float(rest[ix['LeftToeBase'], 1])
    ground = float(J[:, toes, 1].min())
    p = Y.apply(J[:, ix['Hips']] - J[0, ix['Hips']] * [1, 0, 1])
    drift = np.stack([p[np.abs(T - x) <= 0.75].mean(0) for x in T])
    v = np.stack([(p[:, 0] - drift[:, 0]) / stand, (J[:, ix['Hips'], 1] - ground) / stand, (p[:, 2] - drift[:, 2]) / stand], 1)
    tracks.append({'b': 'hips', 'p': 'p', 't': t, 'v': [round(float(x), 4) for x in v.ravel()]})
    return {'name': name, 'duration': t[-1], 'pose': False, 'once': True, 'source': 'Kimodo', 'prompt': prompt, 'tracks': tracks}


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--request', required=True, help='JSON file: {id, prompt, seconds, seed}')
    p.add_argument('--out', required=True)
    p.add_argument('--adapter-repo', required=True); p.add_argument('--kimodo-repo', required=True)
    p.add_argument('--steps', type=int, default=50)
    a = p.parse_args()
    q = json.load(open(a.request))
    sys.path[:0] = [a.adapter_repo, a.kimodo_repo]
    import torch
    from kimodo.model.load_model import load_model
    from kimodo.skeleton import batch_rigid_transform
    from kimodo_qwen_encoder import QwenKimodoEncoder
    t = time.time()
    enc = QwenKimodoEncoder.from_pretrained('ubaada/kimodo-qwen3-0.6b-adapter', device='cpu', dtype='float32')
    model = load_model('Kimodo-SOMA-RP-v1.2', device='cpu', text_encoder=enc)
    print(f'loaded in {time.time() - t:.0f}s', flush=True); t = time.time()
    torch.manual_seed(q['seed'])
    with torch.inference_mode():
        out = model(prompts=[q['prompt']], num_frames=round(q['seconds'] * FPS), num_denoising_steps=a.steps,
                    post_processing=False, return_numpy=False, progress_bar=lambda x: x)
    print(f"generated {q['seconds']}s of motion in {time.time() - t:.0f}s", flush=True)
    sk = model.output_skeleton
    rot, J = out['local_rot_mats'][0].clone(), out['posed_joints'][0].clone()
    _, G = batch_rigid_transform(rot, sk.neutral_joints[None].expand(len(rot), -1, -1), sk.joint_parents, sk.root_idx)
    rest = (sk.neutral_joints - sk.neutral_joints[sk.root_idx]).numpy()
    json.dump(to_clip(q['id'], q['prompt'], G.numpy(), J.numpy(), list(sk.bone_order_names), rest), open(a.out, 'w'), separators=(',', ':'))


if __name__ == '__main__':
    main()
