#!/usr/bin/env python3
"""Regenerate js/sizes.js (width/height of every image) — run after swapping/adding photos:
   python3 tools/make-sizes.py      (needs Pillow: pip install pillow)
The gallery uses these to keep every photo at its true aspect ratio (no cropping).
If a file is missing from the list the page measures it in the browser instead."""
import os, json
from PIL import Image
root = os.path.join(os.path.dirname(__file__), '..')
out = {}
for d, _, fs in os.walk(os.path.join(root, 'images')):
    for f in fs:
        if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
            p = os.path.join(d, f)
            with Image.open(p) as im: out[os.path.relpath(p, root).replace(os.sep, '/')] = list(im.size)
open(os.path.join(root, 'js', 'sizes.js'), 'w').write('window.SIZES = ' + json.dumps(dict(sorted(out.items()))) + ';\n')
print(len(out), 'images')
