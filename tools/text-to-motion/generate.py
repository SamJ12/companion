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
PIN = lambda n: min(15, n // 3)   # frames over which a pose is settled exactly


def active(G, J, use):
    """Frames where something happens: clips often begin or end with her just standing there."""
    import numpy as np
    v = np.abs(np.diff(J[:, use], axis=0)).sum(-1).max(-1) * FPS   # fastest joint, m/s
    v = np.convolve(np.pad(v, 2, 'edge'), np.ones(5) / 5, 'valid')
    on = np.flatnonzero(v > 0.35)
    if len(on) < FPS // 2: return 0, len(G)
    a, b = max(0, on[0] - 6), min(len(G), on[-1] + 10)
    return (a, b) if b - a >= FPS * 1.5 else (max(0, min(a, len(G) - int(FPS * 1.5))), max(b, a + int(FPS * 1.5)))


FLOOR = 0.02   # height of the toe joints when she stands on the floor (Kimodo's metres)


def pose_constraint(poses, frames, names, rest):
    """First and last pose (our bones, see beta/pose-editor.js) as a full-body constraint for Kimodo."""
    import numpy as np
    from scipy.spatial.transform import Rotation as R
    ix = {n: i for i, n in enumerate(names)}
    stand = -float(rest[ix['LeftToeBase'], 1])
    rot, root = np.zeros((len(poses), len(names), 3)), np.zeros((len(poses), 3))
    for k, p in enumerate(poses):   # both skeletons rest in the same T-pose, so local rotations carry over as they are
        for b, (src, _) in BONES.items(): rot[k, ix[src]] = R.from_quat(p['q'][b]).as_rotvec()
        root[k] = np.array(p['p']) * stand + [0, FLOOR, 0]
    return {'type': 'fullbody', 'frame_indices': frames, 'local_joints_rot': rot.tolist(), 'root_positions': root.tolist(),
            'smooth_root_2d': root[:, [0, 2]].tolist()}


def pin(track, target, at_end, frames):
    """Kimodo gets very close to a pose, not exactly on it: spread the small rest over the nearest frames."""
    import numpy as np
    from scipy.spatial.transform import Rotation as R
    n = len(track); d = np.arange(n)[::-1] if at_end else np.arange(n)
    w = np.clip(1 - d / frames, 0, 1); w = w * w * (3 - 2 * w); k = -1 if at_end else 0
    if track.shape[1] == 3: return track + w[:, None] * (np.array(target) - track[k])
    a = R.from_quat(track); off = (R.from_quat(target) * a[k].inv()).as_rotvec()
    return (R.from_rotvec(w[:, None] * off) * a).as_quat()


def to_clip(name, prompt, G, J, names, rest, poses=None, travel=False, given=False):
    """G: global rotations [T, joints, 3, 3], J: joint positions [T, joints, 3], rest: T-pose joints (hips at 0).
    given: she passes through positions that already say where she is and faces (keys).
    travel: nothing is trimmed and she really goes where the motion takes her (for scenes, see beta/scenes.js)."""
    import numpy as np
    from scipy.spatial.transform import Rotation as R
    ix = {n: i for i, n in enumerate(names)}
    if not poses and not travel:
        a, b = active(G, J, [ix[src] for src, _ in BONES.values()])
        G, J = G[a:b], J[a:b]
    # she faces the camera: take out the overall heading of the first half second
    f = G[:FPS // 2, ix['Hips'], :, 2].mean(0)
    Y = R.from_euler('y', 0 if poses or given else -np.arctan2(f[0], f[2]))   # given poses already say where she faces
    W = {b: Y * R.from_matrix(G[:, ix[src]]) for b, (src, _) in BONES.items()}
    T = np.arange(len(G)) / FPS
    t = [round(float(x), 4) for x in T]
    tracks, missed = [], []   # missed: how far off each bone was before pinning, in degrees (first, last)
    for b, (_, parent) in BONES.items():
        q = (W[parent].inv() * W[b] if parent else W[b]).as_quat()
        if poses:
            missed.append([round(float(np.degrees((R.from_quat(q[k]).inv() * R.from_quat(p['q'][b])).magnitude())), 1) for k, p in ((0, poses[0]), (-1, poses[1]))])
            q = pin(pin(q, poses[0]['q'][b], False, PIN(len(q))), poses[1]['q'][b], True, PIN(len(q)))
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
    if given: v = (J[:, ix['Hips']] - [0, FLOOR, 0]) / stand
    elif travel and not poses: v[:, [0, 2]] = p[:, [0, 2]] / stand
    if poses:   # she really moves from the first spot to the last one
        v = (J[:, ix['Hips']] - [0, FLOOR, 0]) / stand
        v = pin(pin(v, poses[0]['p'], False, PIN(len(v))), poses[1]['p'], True, PIN(len(v)))
    tracks.append({'b': 'hips', 'p': 'p', 't': t, 'v': [round(float(x), 4) for x in v.ravel()]})
    return {'name': name, 'duration': t[-1], 'pose': False, 'once': True, 'source': 'Kimodo', 'prompt': prompt, **({'missed': np.max(missed, 0).tolist()} if poses else {}), 'tracks': tracks}


def load(adapter, kimodo):
    sys.path[:0] = [adapter, kimodo]
    from kimodo.model.load_model import load_model
    from kimodo_qwen_encoder import QwenKimodoEncoder
    t = time.time()
    enc = QwenKimodoEncoder.from_pretrained('ubaada/kimodo-qwen3-0.6b-adapter', device='cpu', dtype='float32')
    model = load_model('Kimodo-SOMA-RP-v1.2', device='cpu', text_encoder=enc)
    print(f'loaded in {time.time() - t:.0f}s', flush=True)
    return model


def make(model, q, steps=50, hold=5):
    """hold: a pose given for a few frames is reached smoothly; for a single frame she waits and snaps into it."""
    import torch
    from kimodo.skeleton import batch_rigid_transform
    t = time.time(); torch.manual_seed(q['seed'])
    n, sk, poses, keys = round(q['seconds'] * FPS), model.output_skeleton, q.get('poses'), q.get('keys')
    rest, names = (sk.neutral_joints - sk.neutral_joints[sk.root_idx]).numpy(), list(sk.bone_order_names)
    more = {}
    if poses or keys:
        from kimodo.constraints import FullBodyConstraintSet
        from kimodo.motion_rep.feature_utils import compute_heading_angle
        frames = list(range(hold)) + list(range(n - hold, n))
        given = [poses[0]] * hold + [poses[1]] * hold if poses else []
        if keys:   # one picture each, only the first and the last are held: she moves through them and doesn't stop
            at = {}
            for i, k in enumerate(keys):
                f = min(n - 1, round(k['t'] * FPS))
                for d in range(3 if i in (0, len(keys) - 1) else 1): at[max(0, min(n - 1, f + (d if i == 0 else -d)))] = k
            frames, given = sorted(at), [at[f] for f in sorted(at)]
        c = FullBodyConstraintSet.from_dict(model.skeleton, pose_constraint(given, frames, names, rest))
        for k in ('global_joints_positions', 'global_joints_rots', 'smooth_root_2d', 'root_y_pos', 'global_root_heading'): setattr(c, k, getattr(c, k).float())
        more = {'constraint_lst': [c], 'first_heading_angle': compute_heading_angle(c.global_joints_positions[None], model.skeleton)[0, 0]}
    with torch.inference_mode():
        out = model(prompts=[q['prompt']], num_frames=n, num_denoising_steps=steps,
                    post_processing=False, return_numpy=False, progress_bar=lambda x: x, **more)
    print(f"generated {q['seconds']}s of motion in {time.time() - t:.0f}s", flush=True)
    rot, J = out['local_rot_mats'][0].clone(), out['posed_joints'][0].clone()
    _, G = batch_rigid_transform(rot, sk.neutral_joints[None].expand(len(rot), -1, -1), sk.joint_parents, sk.root_idx)
    return to_clip(q['id'], q['prompt'], G.numpy(), J.numpy(), names, rest, poses, bool(q.get('travel') or keys), bool(keys))


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--request', required=True, help='JSON file from request.py: {id, prompt, seconds, seed, poses}')
    p.add_argument('--out', required=True)
    p.add_argument('--adapter-repo', required=True); p.add_argument('--kimodo-repo', required=True)
    p.add_argument('--steps', type=int, default=50)
    a = p.parse_args()
    clip = make(load(a.adapter_repo, a.kimodo_repo), json.load(open(a.request)), a.steps)
    json.dump(clip, open(a.out, 'w'), separators=(',', ':'))


if __name__ == '__main__':
    main()
