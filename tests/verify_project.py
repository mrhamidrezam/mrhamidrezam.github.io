"""Static checks for mrhamidrezam.github.io central showcase hub."""

from __future__ import annotations

import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]

for rel in ("index.html", "icon.svg", "og-card.png", "css/style.css", "js/catalog.js", "js/app.js", "README.md"):
    assert (ROOT / rel).is_file(), f"Missing {rel}"

html = (ROOT / "index.html").read_text(encoding="utf-8")
assert 'data-theme="light"' in html
assert "@fontsource-variable/estedad" in html
assert "og-card.png" in html

for ref in re.findall(r'(?:href|src)="(\./[^"]+)"', html):
    target = ROOT / ref.removeprefix("./")
    assert target.is_file(), f"Broken local ref: {ref}"

app_code = (ROOT / "js" / "app.js").read_text(encoding="utf-8")
html_ids = set(re.findall(r'\bid="([^"]+)"', html))
for used in re.findall(r"\bel\('([^']+)'\)", app_code):
    assert used in html_ids, f"Missing ID in index.html: {used}"

print("OK: All mrhamidrezam.github.io checks passed.")
