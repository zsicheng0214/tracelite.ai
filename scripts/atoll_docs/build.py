"""Build both editions and publish relative assets for branch-based GitHub Pages."""

from __future__ import annotations

from importlib import metadata
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
TARGET = HERE.parents[1] / "atoll" / "docs"
LOCALES = ("zh", "en")


def render(root: Path, locale: str) -> None:
    subprocess.run(
        [
            sys.executable, "-m", "sphinx", "-q", "-b", "html",
            "-W", "--keep-going", "-c", str(HERE),
            str(HERE / locale), str(root / locale),
        ],
        check=True,
        env={**os.environ, "ATOLL_DOC_LANG": locale},
    )


def put(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)


def publish(root: Path) -> None:
    # GitHub Pages skips names beginning with an underscore. Keep the site's
    # existing Jekyll configuration intact and remap only Sphinx paths.
    for locale in LOCALES:
        out = TARGET / ("en" if locale == "en" else "")
        source = root / locale
        shared = "../static/" if locale == "en" else "static/"
        for html in source.glob("*.html"):
            page = html.read_text(encoding="utf-8")
            page = page.replace("_static/", shared).replace("_sources/", "sources/")
            page = page.replace("/_sphinx_javascript_", "/sphinx_javascript_")
            for js in ("documentation_options.js", "language_data.js"):
                page = page.replace(shared + js, js)
            if html.name == "index.html":
                page = page.replace('/docs/index.html"', '/docs/"')
                page = page.replace('/docs/en/index.html"', '/docs/en/"')
            put(out / html.name, (trim(page) + "\n").encode())
        put(out / "searchindex.js", (source / "searchindex.js").read_bytes())
        for text in (source / "_sources").glob("*.txt"):
            put(out / "sources" / text.name, text.read_bytes())
        for asset in (source / "_static").rglob("*"):
            if not asset.is_file():
                continue
            rel = asset.relative_to(source / "_static")
            # The theme includes another, unused copy of its fonts for older layouts.
            if rel.parts[0] == "fonts" or asset.name in {"versions.js", "badge_only.js"}:
                continue
            if asset.name in {"documentation_options.js", "language_data.js"}:
                put(out / rel, asset.read_bytes().rstrip() + b"\n")
                continue
            target = TARGET / "static" / str(rel).removeprefix("_")
            data = asset.read_bytes()
            if asset.suffix == ".svg":
                data = (trim(data.decode()) + "\n").encode()
            if locale == "en" and target.exists() and target.read_bytes() != data:
                raise RuntimeError(f"Expected a shared resource: {rel}")
            put(target, data)
    for ext in ("css", "js"):
        f = HERE / ("atoll." + ext)
        shutil.copyfile(f, TARGET / "static" / f.name)
    notices = [(HERE / "third-party-notices.txt").read_text(encoding="utf-8")]
    for package in ("Sphinx", "sphinx-rtd-theme", "sphinx-copybutton"):
        dist = metadata.distribution(package)
        license_file = next(f for f in dist.files if f.name.startswith("LICENSE"))
        notices.append(f"{package} {dist.version}\n\n" + dist.locate_file(license_file).read_text(encoding="utf-8"))
    put(TARGET / "static" / "licenses.txt", ("\n\n".join(notices).rstrip() + "\n").encode())


def trim(text: str) -> str:
    return "\n".join(line.rstrip() for line in text.splitlines()).strip()


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as temp:
        root = Path(temp)
        for lang in LOCALES:
            render(root, lang)
        publish(root)
