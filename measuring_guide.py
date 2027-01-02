"""measuring_guide.py - what the page on how to measure takes from the Cut Profile builder.

The builder's source is the one place where the instructions and the drawings live. The source of
the page, _src/how-to-measure/index.html, holds its own words and says where the builder's go:

    <!-- garments -->          the drawings of every garment, once, for the others to point at
    <!-- picture: shirts -->   the garment alone
    <!-- note: shirts -->      which of its numbers are half the way round
    <!-- steps: shirts -->     one row for each measurement: its drawing, name, short and full words
    <!-- sheet: shirts -->     the sheet to print, from <template id="sheet"> in the page

The short words come from <template id="short"> in the page. build.py calls fill() before it takes
the languages apart, so everything here is in all three.
"""

import re


class Stop(Exception):
    """The builder or the page is not as this script reads it."""


def one(pattern: str, text: str, what: str) -> str:
    found = re.findall(pattern, text, re.S)
    if len(found) != 1:
        raise Stop(f"{what}: found {len(found)} times, expected once")
    return found[0]


def garments(builder: str) -> dict:
    """What the builder says of each garment, under the first of its categories."""
    out = {}
    blocks = re.split(r'<div class="sizeblock" data-size="1" data-category="([^"]+)">', builder)[1:]
    for names, block in zip(blocks[::2], blocks[1::2]):
        block = block.split("<svg ", 1)[0]
        attr = 'data-category="[^"]*\\b%s\\b[^"]*"' % names.split()[0]
        drawing = one(r'<svg [^>]*class="drawing" %s[^>]*>(.*?)</svg>' % attr, builder, f"drawing of {names}")
        drawing = re.sub(r"\s*\n\s*", "", re.sub(r"<!--.*?-->", "", drawing, flags=re.S))
        marks = dict(re.findall(r'<g class="m" data-key="(\w+)">(.*?)</g>', drawing))
        steps = []
        for pom in block.split('<div class="pom">')[1:]:
            key = one(r'data-key="(\w+)"', pom, f"measurement of {names}")
            steps.append({
                "key": key,
                "name": one(r"<label [^>]*>(.*?)</label>", pom, f"name of {key}"),
                "main": 'class="tag"' in pom,
                "how": one(r'<div class="how"[^>]*>(.*?)</div>', pom, f"instructions for {key}"),
            })
        if not steps or [s["key"] for s in steps] != list(marks):
            raise Stop(f"{names}: the drawing and the list do not have the same measurements")
        out[names.split()[0]] = {
            "steps": steps, "marks": marks,
            "cloth": one(r'<g class="garment">(.*?)</g>', drawing, f"garment of {names}"),
            "note": one(r'<p class="tg-note" %s[^>]*>(.*?)</p>' % attr, builder, f"note for {names}"),
        }
    return out


BOX = "0 22 600 418"


def svg(inside: str, box: str = BOX, more: str = "") -> str:
    return f'<svg class="drawing{more}" viewBox="{box}" aria-hidden="true" focusable="false">{inside}</svg>'


def bare(mark: str) -> str:
    """The tape and its number, without the box where the builder writes the value."""
    return re.sub(r'<text class="val".*?</text>|<rect class="label-bg[^>]*?(?:/>|></rect>)', "", mark)


def picture(category: str) -> str:
    return svg(f'<use href="#cloth-{category}"/>')


def step_picture(category: str, mark: str) -> str:
    """The garment with one measurement; the detail alone, larger, where the drawing has one."""
    tag = re.search(r'<rect class="inset"[^>]*>', mark)
    if not tag:
        return svg(f'<use href="#cloth-{category}"/><g class="m">{bare(mark)}</g>')
    box = " ".join(one(r'\b%s="([\d.]+)"' % a, tag.group(0), f"inset {a}") for a in ("x", "y", "width", "height"))
    return svg(re.sub(r'<line class="dim lead"[^>]*>', "", bare(mark)), box, " near")


def fill(page: str, builder: str) -> str:
    known = garments(builder)
    parts = {}
    for name in ("short", "sheet"):
        whole = one(r'(\n<template id="%s">.*?</template>)' % name, page, f"template {name}")
        parts[name] = re.sub(r"^\s*<template[^>]*>|</template>$", "", whole)
        page = page.replace(whole, "")
    short = {}
    for only, key, said in re.findall(r'<p(?: data-category="([^"]+)")? data-key="(\w+)">(.*?)</p>', parts["short"]):
        for category in (only.split() or [""]):
            short[category, key] = said
    main = one(r'<span id="main-word">(.*?)</span>\n', parts["short"], "the word for a key measurement")
    rules = one(r'<ol class="rules">(.*?)</ol>', page, "the rules")

    def words(category, key):
        said = short.get((category, key)) or short.get(("", key))
        if not said:
            raise Stop(f"no short words for {key}")
        return said

    # a copy made by <use> reads the page's rules from its own <g> down: the class goes there
    def garments_once(_):
        return ('<svg class="cloths" width="0" height="0" aria-hidden="true" focusable="false"><defs>'
                + "".join(f'<g class="drawing" id="cloth-{c}">{g["cloth"]}</g>' for c, g in known.items()) + "</defs></svg>")

    def steps(category):
        rows = []
        for s in known[category]["steps"]:
            tag = f' <small>{main}</small>' if s["main"] else ""
            rows.append(f'      <li>\n        <div class="pic">{step_picture(category, known[category]["marks"][s["key"]])}</div>\n'
                        f'        <div class="what"><h3>{s["name"]}{tag}</h3><p>{words(category, s["key"])}</p></div>\n'
                        f'        <p class="how">{s["how"]}</p>\n      </li>')
        return '<ol class="steps">\n' + "\n".join(rows) + "\n    </ol>"

    def sheet(category):
        g = known[category]
        name = one(r'<section class="garment" id="%s">.*?<h2>(.*?)</h2>' % category, page, f"heading of {category}")
        rows = "".join(f'<tr><th scope="row"><b>{i}</b>{s["name"]}{f" <em>({main})</em>" if s["main"] else ""}<small>{words(category, s["key"])}</small></th>'
                       + "<td></td>" * 6 + "</tr>" for i, s in enumerate(g["steps"], 1))
        drawn = svg(f'<use href="#cloth-{category}"/>' + "".join(f'<g class="m">{bare(m)}</g>' for m in g["marks"].values()))
        out = parts["sheet"]
        for mark, text in {"name": name, "drawing": drawn, "rules": rules, "rows": rows, "note": g["note"]}.items():
            if out.count(f"<!-- {mark} -->") != 1:
                raise Stop(f"the sheet has no place for its {mark}")
            out = out.replace(f"<!-- {mark} -->", text)
        return out.strip()

    makers = {"picture": picture, "note": lambda c: known[c]["note"], "steps": steps, "sheet": sheet}
    seen = {kind: [] for kind in makers}

    def put(m):
        kind, category = m.groups()
        if category not in known:
            raise Stop(f"the builder has no {category}")
        seen[kind].append(category)
        return makers[kind](category)

    page = re.sub(r"<!-- garments -->", garments_once, page)
    page = re.sub(r"<!-- (picture|note|steps|sheet): (\w+) -->", put, page)
    for kind, listed in seen.items():
        if listed != list(known):
            raise Stop(f"{kind}: the page has {', '.join(listed)}; the builder has {', '.join(known)}")
    return page
