"""The one ordered list of files that make up the playbook. build_playbook.py (PLAYBOOK.md) and build_pdf.py (the PDF) both use it.

Order matters: an AI reads from the top and gives most weight to what comes first.
  Part 1, read first: the CORE page, the worked example, the first-prompt template and the app shell code (what a complete app is and how to build it).
  Part 2, reference: the introduction, the rules for AI agents, every doc, every template, the changelog and contributing guide.
  Part 3, appendix: material from one specific app (Ads Hub, Meta Ads) that most apps do not need.

Everything a builder needs is here. Left out on purpose: LICENSE, CODE_OF_CONDUCT.md, SECURITY.md, llms.txt (an index of links
to these same files), .github/ (issue and PR templates, CI) and assets/ (an example logo image).
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Docs that belong to one app's integration (Ads Hub, Meta Ads): kept in docs/ for stable links, placed last in the build.
APPENDIX_DOCS = ["docs/06-meta-ads-integration.md", "docs/07-meta-token-runbook.md", "docs/18-case-study-ads-hub.md"]

# The app shell code, in reading order.
SHELL = ["templates/shell/AppShell.tsx", "templates/shell/App.tsx", "templates/shell/Dashboard.tsx", "templates/shell/router.ts"]

PART_1 = "Part 1. Read first"
PART_2 = "Part 2. Reference"
PART_3 = "Part 3. Appendix: Ads Hub and Meta"


# (path, title shown above the section in the single file, part)
def playbook_files():
    core = sorted((ROOT / "core").glob("*.md"))
    appendix = [ROOT / p for p in APPENDIX_DOCS]
    docs = [f for f in sorted((ROOT / "docs").glob("*.md")) if f not in appendix]
    templates = sorted((ROOT / "templates").glob("*.md")) + sorted((ROOT / "templates").glob("*.ts"))
    files = [(f, "Core", PART_1) for f in core]
    files += [(ROOT / p, "App shell code", PART_1) for p in SHELL]
    files += [(ROOT / "README.md", "Introduction", PART_2), (ROOT / "AGENTS.md", "Rules for AI agents", PART_2)]
    files += [(f, "Doc", PART_2) for f in docs]
    files += [(f, "Template", PART_2) for f in templates]
    files += [(ROOT / "CHANGELOG.md", "Changelog", PART_2), (ROOT / "CONTRIBUTING.md", "How to improve the playbook", PART_2)]
    files += [(f, "Appendix", PART_3) for f in appendix]
    return [(f, t, part) for f, t, part in files if f.exists()]


# Where each code file goes in the app, and the doc that explains it (shown above the code in PLAYBOOK.md and the PDF).
CODE_NOTES = {
    "templates/shell/AppShell.tsx": "Copy into the app as `src/components/AppShell.tsx` (see core/00-CORE.md, section 1).",
    "templates/shell/App.tsx": "The root of a work app: `src/App.tsx` (see core/00-CORE.md and core/01-example-bus-booking.md).",
    "templates/shell/Dashboard.tsx": "Copy into the app as `src/pages/Dashboard.tsx` and rename the data (see core/00-CORE.md, rule 1 of section 5).",
    "templates/shell/router.ts": "Copy into the app as `src/lib/router.ts`.",
    "templates/request-gate.ts": "Copy into the app as `src/lib/gate.ts` (see doc 29).",
    "templates/safe-storage.ts": "Copy into the app (see doc 29).",
    "templates/seo.ts": "Copy into the app as `src/lib/seo.ts` for every app with public pages (see doc 32).",
    "templates/public-router.ts": "Copy into the app as `src/lib/router.ts` when the app has public pages on a custom domain (see doc 32, step 1).",
}


def code_section(path: Path) -> str | None:
    """A code file wrapped as a markdown section, or None for markdown files."""
    if path.suffix not in (".ts", ".tsx"):
        return None
    rel = path.relative_to(ROOT).as_posix()
    note = CODE_NOTES.get(rel, "Copy this file into the app.")
    return f"## {rel}\n\n{note}\n\n```{path.suffix[1:]}\n{path.read_text(encoding='utf-8').strip()}\n```"


# Every file under these folders must be in the list (checked on every build).
REQUIRED_DIRS = ["core", "docs", "templates"]
