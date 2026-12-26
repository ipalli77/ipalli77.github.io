#!/usr/bin/env python3
"""Build the oer/ folder of the center website from the OER course pages.

    python3 tools/build_oer.py [path to the mece3320-oer folder]

The OER folder is only read. Each page is copied into oer/ with the header,
Teaching menu, logo and footer of teaching.html, and with css/style.css and
css/oer.css as its style. Run it again after the OER pages, or the header or
footer of the center website, change. Every file in oer/ except .git is replaced on each
run, so edit the OER source or css/oer.css and not the files in oer/.
"""
import hashlib
import re
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parents[1]
OUT = SITE / "oer"
MARK = ".built-by-build_oer"
SKIP = {".git", ".DS_Store", "README.md", "favicon.svg"}
FONTS = ("https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;1,400;1,600"
         "&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap")
CC = '<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>'

README = """# Open Course Materials, Center for Aerospace Research

This branch holds the pages shown at https://ipalli77.github.io/oer/. They are built from the
`main` branch by `tools/build_oer.py` of the center website, which adds the header, footer and
style of the center. Edit the pages on `main` or in the center website, and not on this branch.

The pages use the stylesheets, logo and menu script at https://ipalli77.github.io/.
"""


def sub(pattern, repl, text, where, flags=re.S):
    """Replace exactly one match, and stop if the page does not have it."""
    text, n = re.subn(pattern, lambda m: repl(m) if callable(repl) else repl, text, flags=flags)
    if n != 1:
        sys.exit(f"{where}: expected one match and found {n} for {pattern}")
    return text


def center_parts():
    """Header and footer of the center website, from teaching.html."""
    page = (SITE / "teaching.html").read_text(encoding="utf-8")
    header = re.search(r'<header class="site-header">.*?</header>', page, re.S).group(0)
    footer = re.search(r'<footer class="site-footer">.*?</footer>', page, re.S).group(0)
    header = sub(r'<li class="nav-item has-dropdown">(?=\s*<button[^>]*>Teaching<)',
                 '<li class="nav-item has-dropdown is-active">', header, "teaching.html")
    footer = sub(r"All rights reserved\.", f"Course materials are licensed under {CC} unless a page states otherwise.",
                 footer, "teaching.html")
    return header, footer


def relink(html, root):
    """Point the links of the center header or footer at the site root."""
    return re.sub(r'(href|src)="(?!#|[a-z]+:)', rf'\1="{root}', html)


def convert_css(css):
    """Keep the OER rules, with names that do not clash with css/style.css."""
    css = re.sub(r"(?<![\w-])--(?=[a-z])", "--oer-", css)
    return re.sub(r"\.(brand|site-nav|hero)(?![\w-])", r".course-\1", css)


def convert_page(html, rel, header, footer, version):
    root = "../" * (len(rel.parts))          # from the page to the center website
    oer = "../" * (len(rel.parts) - 1)       # from the page to oer/
    where = str(rel)
    html = sub(r'<link rel="icon"[^>]*>',
               f'<link rel="icon" type="image/png" href="{root}images/favicon-64.png">', html, where)
    html = sub(r'<link rel="stylesheet" href="([^"?]*)[^"]*">', lambda m: "\n".join([
        '<link rel="preconnect" href="https://fonts.googleapis.com">',
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
        f'<link rel="stylesheet" href="{FONTS.replace("&", "&amp;")}">',
        f'<link rel="stylesheet" href="{root}css/style.css?v={version}">',
        f'<link rel="stylesheet" href="{m.group(1)}?v={version}">',
        f'<link rel="stylesheet" href="{root}css/oer.css?v={version}">']), html, where)

    # Course bar in place of the OER header, then the center header above it.
    html = sub(r'<header class="site-head">(.*?)</header>',
               lambda m: f'<div class="site-head">{m.group(1)}</div>', html, where)
    crumbs = f'<a href="{root}teaching.html">Teaching</a>'
    if where != "index.html":
        crumbs += f' <span aria-hidden="true">/</span> <a href="{oer}index.html">Open Course Materials</a>'
    html = sub(r'<a class="brand-org".*?</a>', f'<p class="course-crumbs">{crumbs}</p>', html, where)
    html = html.replace('<div class="brand">', '<div class="course-brand">')
    html = html.replace('<nav class="site-nav"', '<nav class="course-site-nav"')
    html = re.sub(r'class="hero(?=[ "])', 'class="course-hero', html)
    html = html.replace('aria-label="Site"', 'aria-label="Course"')
    html = sub(r'<div class="scale" aria-hidden="true"></div>', relink(header, root), html, where)

    # The page head has the title on these pages, so it is not repeated around it.
    if where == "index.html":
        html = sub(r'<div class="site-head">.*?</nav>\s*</div>\s*</div>\s*', "", html, where)
        html = sub(r'(?=<h1 id="landing-title">)', f'<p class="eyebrow"><a href="{root}teaching.html">Teaching</a></p>\n  ',
                   html, where)
        html = sub(r'\s*<p class="hero-sub">.*?</p>', "", html, where)
        html = sub(r'(<p class="publisher">.*?</p>)', lambda m: m.group(1) + """
  <ul class="course-links hero-links" aria-label="On this page">
    <li><a href="#courses">Courses</a></li>
    <li><a href="#about">About these materials</a></li>
  </ul>""", html, where)
    elif rel.name == "index.html" and len(rel.parts) == 2:
        html = sub(r'\s*<a class="brand-title".*?</a>', "", html, where)
        html = sub(r'<p class="publisher">.*?</p>', '<p class="publisher">Department of Mechanical Engineering</p>',
                   html, where)

    # Course links and license, then the center footer.
    html = sub(r'<footer class="site-foot">(.*?)</footer>',
               lambda m: f'<div class="site-foot">{m.group(1)}</div>\n{relink(footer, root)}', html, where)
    html = sub(r'\s*<div class="foot-org">.*?</div>', "", html, where)
    html = html.replace('aria-label="Footer"', 'aria-label="Course pages"')
    html = sub(r"</body>", f'<script src="{root}js/main.js"></script>\n</body>', html, where)

    # The typefaces of these pages differ from those of the OER pages.
    if rel.name == "about.html":
        html = sub(r"The text is set in Literata.*?</p>",
                   "The text is set in Inter and the headings in Source Serif 4, both loaded from Google Fonts. "
                   "The labels in the simulations are set in Barlow Semi Condensed. All three typefaces are released "
                   "under the SIL Open Font License 1.1.</p>", html, where)
    return html


def main():
    default = SITE.parents[2] / "Teaching & Accreditation" / "OER" / "mece3320-oer"
    src = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else default
    if not (src / "measurements-instrumentation" / "index.html").is_file():
        sys.exit(f"The OER pages were not found in {src}")
    if OUT == src or OUT in src.parents or src in OUT.parents:
        sys.exit("The OER folder and the output folder must be separate.")
    if OUT.exists():
        if not (OUT / MARK).is_file():
            sys.exit(f"{OUT} was not made by this script, so it was left as it is.")
    OUT.mkdir(exist_ok=True)
    built = set()

    def put(rel, data):
        """Write a file only if it changed. iCloud Drive makes duplicates of files that are deleted and made again."""
        to = OUT / rel
        built.add(to)
        if not to.is_file() or to.read_bytes() != data:
            to.parent.mkdir(parents=True, exist_ok=True)
            to.write_bytes(data)

    put(MARK, b"Built by tools/build_oer.py. Files here are replaced on each run.\n")
    put("README.md", README.encode("utf-8"))

    header, footer = center_parts()
    styles = (SITE / "css/style.css").read_bytes() + (SITE / "css/oer.css").read_bytes()
    version = hashlib.sha1(styles).hexdigest()[:8]
    pages = files = 0
    for f in sorted(src.rglob("*")):
        rel = f.relative_to(src)
        if not f.is_file() or SKIP & set(rel.parts):
            continue
        if f.suffix == ".html":
            put(rel, convert_page(f.read_text(encoding="utf-8"), rel, header, footer, version).encode("utf-8"))
            pages += 1
        elif f.name == "site.css":
            put(rel, convert_css(f.read_text(encoding="utf-8")).encode("utf-8"))
        else:
            put(rel, f.read_bytes())
            files += 1
    # Remove files that are not part of this build, and leave the .git folder alone.
    for f in sorted(OUT.rglob("*"), reverse=True):
        if ".git" in f.relative_to(OUT).parts or f in built:
            continue
        if f.is_dir():
            if not any(f.iterdir()):
                f.rmdir()
        else:
            f.unlink()
    print(f"Wrote {pages} pages and copied {files} other files to {OUT}")


if __name__ == "__main__":
    main()
