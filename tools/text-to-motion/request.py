"""Checks what was asked for (from the app, or a "[Motion]" issue) and writes it to request.json. Never trusts the input."""
import json, math, os, re, sys

BONES = ['hips', 'spine', 'chest', 'upperChest', 'neck', 'head'] + [s + b for s in ('left', 'right') for b in
    ('Shoulder', 'UpperArm', 'LowerArm', 'Hand', 'UpperLeg', 'LowerLeg', 'Foot', 'Toes')]


def numbers(v, n, limit):
    v = [float(x) for x in v]
    if len(v) != n or not all(math.isfinite(x) and abs(x) <= limit for x in v): raise ValueError
    return v


def pose(p):
    """One body position from the pose editor: a rotation per bone, and where the hips are (1 = standing tall)."""
    q = {}
    for b in BONES:
        v = numbers(p['q'][b], 4, 1.01); size = math.hypot(*v)
        if size < 0.9: raise ValueError
        q[b] = [x / size for x in v]
    return {'p': numbers(p['p'], 3, 3), 'q': q}


raw = os.environ.get('REQUEST', '')
m = re.search(r'\{.*\}', raw, re.S)
try: r = json.loads(m.group(0)) if m else {}
except ValueError: r = {}
rid, prompt = str(r.get('id', '')), ' '.join(str(r.get('prompt', '')).split())[:300]
if not re.fullmatch(r'm[a-z0-9]{6,24}', rid): sys.exit('Bad request id')
poses = None
if r.get('poses'):
    try: poses = [pose(p) for p in r['poses']]
    except (KeyError, TypeError, ValueError): sys.exit('Broken poses')
    if len(poses) != 2: sys.exit('Broken poses')
keys = None   # a scene: positions she passes through at given seconds (tools/scenes/keys.py)
if r.get('keys'):
    try: keys = [{'t': numbers([k['t']], 1, 10)[0], **pose(k)} for k in r['keys']][:16]
    except (KeyError, TypeError, ValueError): sys.exit('Broken keys')
    if any(b['t'] - a['t'] < 0.2 for a, b in zip(keys, keys[1:])) or keys[0]['t'] < 0: sys.exit('Keys too close')
if len(prompt) < 3 and not poses: sys.exit('Empty prompt')
# the model learned from captions that start with "A person ..."
prompt = re.sub(r'^(please\s+)?(she|he|they|you|her|him|the (girl|woman|character|companion))\b(\s+(should|is|are))?', 'A person', prompt, flags=re.I)
if prompt and not re.search(r'\b(person|someone|people|man|woman)\b', prompt, re.I): prompt = 'A person ' + prompt[0].lower() + prompt[1:]
try: seconds = min(10.0, max(2.0, float(r.get('seconds', 4))))
except (TypeError, ValueError): seconds = 4.0
try: seed = int(r.get('seed', 42)) % 2**31
except (TypeError, ValueError): seed = 42
json.dump({'id': rid, 'prompt': prompt, 'seconds': seconds, 'seed': seed, 'poses': poses, 'keys': keys, 'travel': r.get('travel') is True}, open('request.json', 'w'))
with open(os.environ['GITHUB_OUTPUT'], 'a') as f: f.write(f'id={rid}\n')
