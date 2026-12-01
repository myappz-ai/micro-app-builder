#!/usr/bin/env python3
"""Join the whole playbook into one PLAYBOOK.md, in three parts (see playbook_files.py):
Part 1 read first (CORE, the worked example, the app shell code), Part 2 reference (README, AGENTS.md, every doc and template,
changelog, contributing), Part 3 appendix (Ads Hub and Meta). Every file goes in verbatim; the build fails if one is missing."""
import sys
from datetime import date
from playbook_files import ROOT, REQUIRED_DIRS, PART_1, code_section, playbook_files

files = playbook_files()
rels = [f.relative_to(ROOT).as_posix() for f, _, _ in files]

parts = [
    "# Micro App Builder: Micro App Playbook (single file)\n\n",
    f"Built {date.today().isoformat()} from the micro-app-builder repository, for building apps on MyAppz App Builder. "
    "This one file is the entire playbook. **Read Part 1 first and follow it: it is what matters most.** "
    "It says what a complete app is (app shell with side menu, top bar, account menu and phone tab bar; a dashboard home; "
    "list, detail and form screens; roles; settings), the plan to write before any code, the build with the real App Builder "
    "tool names, and what done means. Part 2 is the reference for each step; Part 3 is the Ads Hub and Meta appendix. "
    "Each section below is one file of the repository, copied verbatim.\n\n",
    "## Contents\n",
]
current = None
for (f, title, part), rel in zip(files, rels):
    if part != current:
        parts.append(f"\n**{part}**\n\n")
        current = part
    parts.append(f"- {title}: `{rel}`\n")

current = None
for (f, title, part), rel in zip(files, rels):
    if part != current:
        intro = " Read this part fully before you build." if part == PART_1 else ""
        parts.append(f"\n\n---\n\n# {part}\n\n<!-- {part} -->{intro}\n")
        current = part
    body = f.read_text(encoding="utf-8").strip()
    parts.append(f"\n\n---\n\n<!-- file: {rel} -->\n")
    if f.name == "AGENTS.md":
        parts.append("**Rules for AI agents** (from `AGENTS.md`). Follow these with the CORE page in Part 1.\n\n")
    parts.append((code_section(f) or body) + "\n")

text = "".join(parts)

# Verify: every source file is present verbatim, and nothing under core/, docs/ or templates/ was left out.
problems = []
for f, _, _ in files:
    if f.read_text(encoding="utf-8").strip() not in text:
        problems.append(f"not verbatim: {f.relative_to(ROOT)}")
for d in REQUIRED_DIRS:
    for f in sorted((ROOT / d).rglob("*")):
        if f.is_file() and f.relative_to(ROOT).as_posix() not in rels:
            problems.append(f"missing from the playbook list: {f.relative_to(ROOT)}")
if not rels or not rels[0].startswith("core/"):
    problems.append("PLAYBOOK.md must start with the core/ files")
if problems:
    print("\n".join(problems))
    sys.exit(1)

out = ROOT / "PLAYBOOK.md"
out.write_text(text, encoding="utf-8")
core_kb = sum(len(f.read_text(encoding="utf-8")) for f, _, p in files if p == PART_1) // 1024
print(f"wrote {out} ({out.stat().st_size // 1024} KB, {len(files)} files, all verbatim; Part 1 is {core_kb} KB)")
