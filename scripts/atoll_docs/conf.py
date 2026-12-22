"""Configuration shared by both editions of the Atoll reference."""

import os

project = "Atoll"
author = "TraceLite AI"
copyright = "2026, TraceLite AI"
version = release = "0.1.0"
english = os.environ.get("ATOLL_DOC_LANG") == "en"
language = "en" if english else "zh_CN"
extensions = ["sphinx_copybutton"]
templates_path = ["templates"]
html_theme = "sphinx_rtd_theme"
html_title = "Atoll " + release
html_baseurl = "https://tracelite.ai/atoll/docs/" + ("en/" if english else "")
html_theme_options = {
    "navigation_depth": 3,
    "collapse_navigation": True,
    "sticky_navigation": True,
    "prev_next_buttons_location": "bottom",
    "version_selector": False,
    "language_selector": False,
}
html_context = {"english": english, "project_path": "../../" if english else "../"}
html_use_index = False
html_search_language = "en" if english else "zh"
html_css_files = ["atoll.css"]
html_js_files = ["atoll.js"]
html_permalinks_icon = "¶"
html_last_updated_fmt = None
html_show_sourcelink = True
smartquotes = False
highlight_language = "text"
copybutton_selector = "div.highlight-bash pre, div.highlight-python pre, div.highlight-yaml pre"


def add_section_labels(app, docname, source):
    """Provide shared deep links even when the translated title differs."""
    lines = source[0].splitlines()
    number = 0
    for i, line in enumerate(lines[:-1]):
        if line and lines[i + 1].startswith("----"):
            number += 1
            lines[i] = f".. _{docname}-part-{number}:\n\n{line}"
    source[0] = "\n".join(lines) + "\n"


def setup(app):
    app.connect("source-read", add_section_labels)
