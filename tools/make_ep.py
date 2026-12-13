"""Patch an episode's src/shots.js between //@X-BEGIN / //@X-END markers.
usage: python3 make_ep.py <ep dir> <parts dir>
parts dir holds any of: head.js q.js counter.js sets.js setsline.js ans.js (each replaces the block of the same name)."""
import sys, os, re
ep, parts = sys.argv[1:3]
p = os.path.join(ep, 'src/shots.js'); s = open(p).read()
for name in ['head', 'q', 'counter', 'sets', 'setsline', 'ans']:
    f = os.path.join(parts, name + '.js')
    if not os.path.exists(f): continue
    tag = name.upper()
    b, e = f'//@{tag}-BEGIN\n', f'//@{tag}-END\n'
    i0, i1 = s.index(b) + len(b), s.index(e)
    s = s[:i0] + open(f).read().rstrip('\n') + '\n' + s[i1:]
open(p, 'w').write(s); print('patched', p)
