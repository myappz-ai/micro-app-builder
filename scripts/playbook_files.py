"""The one ordered list of files that make up the playbook. build_playbook.py (PLAYBOOK.md) and build_pdf.py (the PDF) both use it.

Everything a builder needs is here. Left out on purpose: LICENSE, CODE_OF_CONDUCT.md, SECURITY.md, llms.txt (an index of links
to these same files), .github/ (issue and PR templates, CI) and assets/ (an example logo image).
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# (path, title shown above the section in the single file)
def playbook_files():
    docs = sorted((ROOT / "docs").glob("*.md"))
    templates = sorted((ROOT / "templates").glob("*.md")) + sorted((ROOT / "templates").glob("*.ts"))
    files = [(ROOT / "README.md", "Introduction"), (ROOT / "AGENTS.md", "Rules for AI agents")]
    files += [(f, "Doc") for f in docs]
    files += [(f, "Template") for f in templates]
    files += [(ROOT / "CHANGELOG.md", "Changelog"), (ROOT / "CONTRIBUTING.md", "How to improve the playbook")]
    return [(f, t) for f, t in files if f.exists()]

# Every file under these folders must be in the list (checked on every build).
REQUIRED_DIRS = ["docs", "templates"]
