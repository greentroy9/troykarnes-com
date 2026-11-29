"""Regenerate app/site.css from the approved mockups.

The redesign's CSS is authored in mockups/troykarnes-redesign-d3.html (homepage)
and mockups/build-pages.ps1 ($extraCss, interior pages). This script copies those
rules into the app and scopes every one of them to `.d3`, so the journal app and
any page not yet ported keep their existing look.

Run it after changing the mockups; do not hand-edit app/site.css.
    python scripts/port-d3-css.py
"""
import io, os, re

MOCKUPS = os.environ.get(
    "D3_MOCKUPS",
    r"C:\Users\troyd\Desktop\Claude-Work\Projects\Claude Code\Troy's Website\mockups",
)
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "app", "site.css")


def split_blocks(text):
    out, i, n, start = [], 0, len(text), 0
    while i < n:
        if text[i] == "{":
            prelude = text[start:i]
            depth, j = 1, i + 1
            while j < n and depth:
                if text[j] == "{":
                    depth += 1
                elif text[j] == "}":
                    depth -= 1
                j += 1
            out.append((prelude, text[i + 1 : j - 1]))
            i = start = j
        else:
            i += 1
    return out


def prefix_sel(sel):
    parts = []
    for s in (p.strip() for p in sel.split(",")):
        if not s:
            continue
        if s in ("body", "html"):
            parts.append(".d3")
        elif s.startswith("html.js"):
            parts.append(s.replace("html.js", ".d3.js", 1).strip())
        else:
            parts.append(".d3 " + s)
    return ",".join(parts)


def render(blocks, depth=0):
    pad = "  " * depth
    out = []
    for prelude, body in blocks:
        pre = prelude.strip()
        for c in re.findall(r"/\*.*?\*/", pre, re.S):
            out.append(pad + c)
        sel = " ".join(re.sub(r"/\*.*?\*/", "", pre, flags=re.S).split())
        if sel.startswith("@"):
            out.append(pad + sel + "{")
            out.append(render(split_blocks(body), depth + 1))
            out.append(pad + "}")
        elif sel == ":root":
            out.append(pad + ":root{" + " ".join(body.split()) + "}")
        else:
            out.append(pad + prefix_sel(sel) + "{" + " ".join(body.split()) + "}")
    return "\n".join(out)


def main():
    home = io.open(os.path.join(MOCKUPS, "troykarnes-redesign-d3.html"), encoding="utf-8").read()
    ps = io.open(os.path.join(MOCKUPS, "build-pages.ps1"), encoding="utf-8").read()
    css_home = re.search(r"(?s)<style>(.*?)</style>", home).group(1)
    css_extra = re.search(r"(?s)\$extraCss = @'\s*<style>(.*?)</style>\s*'@", ps).group(1)

    head = (
        "/* The D3 redesign, ported from mockups/troykarnes-redesign-d3.html.\n"
        "   Every rule is scoped to .d3 so the journal app keeps its own look.\n"
        "   Regenerate rather than hand-edit: see scripts/port-d3-css.py */\n\n"
    )
    body = (
        render(split_blocks(css_home))
        + "\n\n/* ---- interior pages ---- */\n"
        + render(split_blocks(css_extra))
    )
    io.open(OUT, "w", encoding="utf-8", newline="\n").write(head + body + "\n")
    print("wrote", OUT)


if __name__ == "__main__":
    main()
