#!/usr/bin/env python3
"""Join the whole playbook into one PLAYBOOK.md: README, AGENTS.md (rules for AI agents), every doc, every template
(including the .ts code), the changelog and the contributing guide. Every file goes in verbatim; the build fails if one is missing."""
import sys
from datetime import date
from playbook_files import ROOT, REQUIRED_DIRS, playbook_files

files = playbook_files()
rels = [f.relative_to(ROOT).as_posix() for f, _ in files]

parts = [
    "# Micro App Builder: Micro App Playbook (single file)\n\n",
    f"Built {date.today().isoformat()} from the micro-app-builder repository. "
    "This one file is the entire playbook: the introduction, the rules for AI agents (AGENTS.md), every doc in docs/, "
    "every template and code file in templates/, the changelog and how to contribute. Upload it to a Claude or ChatGPT "
    "project, or give its link to any AI tool. Each section below is one file of the repository, copied verbatim.\n\n",
    "## Contents\n\n",
]
for (f, title), rel in zip(files, rels):
    parts.append(f"- {title}: `{rel}`\n")

for (f, title), rel in zip(files, rels):
    body = f.read_text(encoding="utf-8").strip()
    parts.append(f"\n\n---\n\n<!-- file: {rel} -->\n")
    if f.name == "AGENTS.md":
        parts.append("**Rules for AI agents** (from `AGENTS.md`). Follow these before anything else.\n\n")
    if f.suffix == ".ts":
        body = f"## {rel}\n\nCopy this file into the app (see doc 29).\n\n```ts\n{body}\n```"
    parts.append(body + "\n")

text = "".join(parts)

# Verify: every source file is present verbatim, and nothing under docs/ or templates/ was left out.
problems = []
for f, _ in files:
    if f.read_text(encoding="utf-8").strip() not in text:
        problems.append(f"not verbatim: {f.relative_to(ROOT)}")
for d in REQUIRED_DIRS:
    for f in sorted((ROOT / d).rglob("*")):
        if f.is_file() and f.relative_to(ROOT).as_posix() not in rels:
            problems.append(f"missing from the playbook list: {f.relative_to(ROOT)}")
if problems:
    print("\n".join(problems))
    sys.exit(1)

out = ROOT / "PLAYBOOK.md"
out.write_text(text, encoding="utf-8")
print(f"wrote {out} ({out.stat().st_size // 1024} KB, {len(files)} files, all verbatim)")
