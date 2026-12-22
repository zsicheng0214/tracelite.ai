# Atoll documentation

The Chinese and English manuals live at [tracelite.ai/atoll/docs/](https://tracelite.ai/atoll/docs/). The independent [Plugin Hub](https://tracelite.ai/atoll/hub/) contains searchable API and configuration details.

## Editing

- [zh/](zh/index.rst) and [en/](en/index.rst) hold parallel reStructuredText chapters. Use matching file names and section order to preserve links when readers switch language. Update both indexes when adding a chapter.
- [conf.py](conf.py) configures Sphinx, the Read the Docs theme, locales and anchors. [templates/](templates/layout.html) holds the sidebar override.
- [atoll.css](atoll.css) and [atoll.js](atoll.js) refine typography, language switching and Chinese query tokenization.
- [build.py](build.py) renders both locales and maps Sphinx assets to ordinary directory names for GitHub Pages. It shares theme fonts, scripts and styles and retains separate search data for each language.

## Building

From the repository root, using Python 3.12 and uv, run

```sh
uv run --no-project --with-requirements scripts/atoll_docs/requirements.txt python scripts/atoll_docs/build.py
python3 -m http.server 8765 --bind 127.0.0.1
```

Visit [the preview](http://127.0.0.1:8765/atoll/docs/). Check the language switch, chapter navigation, source links, code copying and search in both languages. Commit [generated pages](../../atoll/docs/index.html) with source edits. Review obsolete outputs explicitly when retiring chapters.

The first edition reflects the Atoll 0.1.0 CLI and examples at revision `7b7b631`. The [dependency list](requirements.txt) pins the documentation tools. License notices are collected in the [static distribution](../../atoll/docs/static/licenses.txt).
