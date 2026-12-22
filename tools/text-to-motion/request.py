"""Checks what was asked for (from the app, or a "[Motion]" issue) and writes it to request.json. Never trusts the input."""
import json, os, re, sys

raw = os.environ.get('REQUEST', '')
m = re.search(r'\{.*\}', raw, re.S)
try: r = json.loads(m.group(0)) if m else {}
except ValueError: r = {}
rid, prompt = str(r.get('id', '')), ' '.join(str(r.get('prompt', '')).split())[:300]
if not re.fullmatch(r'm[a-z0-9]{6,24}', rid): sys.exit('Bad request id')
if len(prompt) < 3: sys.exit('Empty prompt')
# the model learned from captions that start with "A person ..."
prompt = re.sub(r'^(please\s+)?(she|he|they|you|her|him|the (girl|woman|character|companion))\b(\s+(should|is|are))?', 'A person', prompt, flags=re.I)
if not re.search(r'\b(person|someone|people|man|woman)\b', prompt, re.I): prompt = 'A person ' + prompt[0].lower() + prompt[1:]
try: seconds = min(10.0, max(2.0, float(r.get('seconds', 4))))
except (TypeError, ValueError): seconds = 4.0
try: seed = int(r.get('seed', 42)) % 2**31
except (TypeError, ValueError): seed = 42
json.dump({'id': rid, 'prompt': prompt, 'seconds': seconds, 'seed': seed}, open('request.json', 'w'))
with open(os.environ['GITHUB_OUTPUT'], 'a') as f: f.write(f'id={rid}\n')
