"""Bundle modular CSS and JS into a single standalone HTML file for offline PC & mobile use."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
DIST.mkdir(exist_ok=True)

html = (ROOT / "index.html").read_text(encoding="utf-8")

css_files = ["styles/tokens.css", "styles/main.css"]
for rel in css_files:
    content = (ROOT / rel).read_text(encoding="utf-8")
    tag = f'<link rel="stylesheet" href="{rel}">'
    assert tag in html, f"Missing CSS tag: {tag}"
    html = html.replace(tag, f"<style>\n{content}\n</style>")

js_files = [
    "js/speech.js",
    "js/data-lessons-1-6.js",
    "js/data-lessons-7-11.js",
    "js/data-lessons-12-15.js",
    "js/data-pdf-special.js",
    "js/data-mock-exam.js",
    "js/app.js",
]
for rel in js_files:
    content = (ROOT / rel).read_text(encoding="utf-8")
    tag = f'<script src="{rel}"></script>'
    assert tag in html, f"Missing JS tag: {tag}"
    html = html.replace(tag, f"<script>\n{content}\n</script>")

out_path = DIST / "HSK1-DeCuong-OnThi.html"
out_path.write_text(html, encoding="utf-8")
print(f"Bundled successfully -> {out_path} ({out_path.stat().st_size:,} bytes)")
