#!/usr/bin/env python3
"""Splits a BUNDLE-N.txt file into the project tree.
Usage: python3 SPLIT-BUNDLE.py <bundle.txt> <project_root>
"""
import sys, os, re

bundle_path, root = sys.argv[1], sys.argv[2]
text = open(bundle_path, encoding="utf-8").read()
parts = re.split(r'^===== FILE: (.+?) =====$', text, flags=re.M)

written = []
for i in range(1, len(parts), 2):
    rel, body = parts[i].strip(), parts[i + 1]
    body = body.lstrip("\n").rstrip() + "\n"
    dest = os.path.join(root, rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    open(dest, "w", encoding="utf-8").write(body)
    written.append((rel, body.count("\n")))

for rel, lines in written:
    print(f"{lines:>5}  {rel}")
print(f"\n{len(written)} files written")
