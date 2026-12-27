#!/usr/bin/env python3
"""shop_answers.py - what the reference implementation answers in the demo shop.

    python shop_answers.py            dry run: says whether demo-shop/answers.json would change
    python shop_answers.py --write    writes it

The demo shop shows three example people. Their answers are worked out here, once, so that a
visitor sees them at once; only someone who types measurements of their own makes the page load
Python, which then does the same with the same wheel.

The program is imported from the wheel in try/, the one the pages run, and nothing is installed.
Each person's profile is compared with each Cut Profile of the shop, at the person's own level
(full): the report, and then what the same comparison says of every size taken by itself, so that
someone who picks another size sees how that one would fit. The people, the shirts and the files
they are in are read from the page, _src/demo-shop/index.html, where they are listed once.

As in demo_reports.py, a profile is read as of its own updated_at: how old a measurement is counts,
and the demo must not change with the calendar.

build.py makes the same comparison and writes nothing if the file does not hold what the wheel says.
"""

import json
import re
import sys
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PAGE = ROOT / "_src" / "demo-shop" / "index.html"
ANSWERS = ROOT / "demo-shop" / "answers.json"


class Stop(Exception):
    """Something is wrong: say what, and write nothing."""


def table(name: str, text: str) -> dict:
    """One of the page's tables of files: const NAME = { "key": "/path.json", ... };"""
    found = re.search(r"\bconst %s = (\{.*?\});" % name, text, re.DOTALL)
    if not found:
        raise Stop(f"{name} not found in {PAGE.relative_to(ROOT).as_posix()}")
    return json.loads(found.group(1))


def load(url: str) -> dict:
    path = ROOT / url.lstrip("/")
    if not path.is_file():
        raise Stop(f"{url} is missing")
    return json.loads(path.read_text(encoding="utf-8"))


def answer(match, profile: dict, garment: dict) -> dict:
    """The report at full, and the judgement of each zone for every size taken by itself."""
    def report(of: dict) -> dict:
        return match.recommend(profile, of, disclosure_level="full").to_json()

    sizes = {}
    for size in garment["sizes"]:
        alone = report({**garment, "sizes": [size]})
        sizes[size["size_label"]] = {
            line["zone"]: [line["assessment"], line.get("ease_cm")] for line in alone["explanation"]
        }
    return {"report": report(garment), "sizes": sizes}


def answers() -> str:
    """The text demo-shop/answers.json has to hold."""
    text = PAGE.read_text(encoding="utf-8")
    wheel = re.search(r'\bWHEEL = "(/try/agiofit-([\d.]+)-py3-none-any\.whl)"', text)
    if not wheel:
        raise Stop("WHEEL not found in the page of the demo shop")
    path = ROOT / wheel.group(1).lstrip("/")
    if not path.is_file():
        raise Stop(f"{wheel.group(1)} is missing")
    sys.path.insert(0, str(path))
    from agiofit import match

    if str(path) not in str(match.__file__):
        raise Stop(f"agiofit was imported from {match.__file__}, not from the wheel")
    garments = {key: load(url) for key, url in table("CUT_PROFILES", text).items()}
    out = {}
    clock = match._now
    try:
        for person, url in table("PROFILES", text).items():
            profile = load(url)
            then = datetime.fromisoformat(profile["updated_at"].replace("Z", "+00:00"))
            match._now = lambda then=then: then
            out[person] = {key: answer(match, profile, garment) for key, garment in garments.items()}
    finally:
        match._now = clock
    lines = [f'    {json.dumps(person)}: {{\n' + ",\n".join(
        f"      {json.dumps(key)}: {json.dumps(value, ensure_ascii=False)}" for key, value in found.items()
    ) + "\n    }" for person, found in out.items()]
    return ('{\n  "agiofit": ' + json.dumps(wheel.group(2)) + ',\n  "answers": {\n'
            + ",\n".join(lines) + "\n  }\n}\n")


def main() -> int:
    name = ANSWERS.relative_to(ROOT).as_posix()
    try:
        wanted = answers()
    except Stop as problem:
        print(f"\n  Nothing written: {problem}\n")
        return 1
    if ANSWERS.is_file() and ANSWERS.read_text(encoding="utf-8") == wanted:
        print(f"\n  {name} already holds what the wheel answers.\n")
        return 0
    if "--write" not in sys.argv:
        print(f"\n  {name} would change. To write it:  python shop_answers.py --write\n")
        return 0
    with open(ANSWERS, "w", encoding="utf-8", newline="") as f:
        f.write(wanted)
    print(f"\n  Written: {name}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
