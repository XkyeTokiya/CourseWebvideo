import json
import re
from pathlib import Path

BASE = Path(__file__).resolve().parents[2]
WORK = BASE.parent / ".tmp/work/player/episode-37"

ap = json.loads((BASE / "episodes/episode-37/inputs/episode-37-a-page.json").read_text())
pages = ap["pages"]

rough = (BASE / "episodes/episode-37/inputs/episode-37-visual-rough.md").read_text()
rough_units = {}
rough_media = {}
for section in re.split(r"^## ", rough, flags=re.M)[1:]:
    head = section.splitlines()[0]
    m = re.match(r"(A\d{3})\s*[｜|]\s*(.*)", head)
    if not m:
        continue
    a_id = m.group(1)
    rough_units[a_id] = re.findall(r"`(U\d{3})", section)
    rough_media[a_id] = re.findall(r"`(M\d{3})", section)

sections = [s.strip() for s in Path(__file__).with_name("outline-sections.md").read_text().split("<!-- NEXT -->") if s.strip()]
assert len(sections) == len(pages), (len(sections), len(pages))

heading_re = re.compile(
    r"^##\s+(\d+)\.\s+([a-z0-9-]+)\s*(?:—|–|-)\s+(.+?)\s*[（(](\d+)\s+steps?\s+·\s*~?(\d+)s[）)]\s*$",
    re.M,
)
page_re = re.compile(r"^\s*\*\*A-page\s+/\s+Chapter\*\*\s*[：:]\s*`?(A\d{3})`?\s*$", re.M)
ref_re = re.compile(r"(?<![A-Za-z0-9-])([SURM]\d{3})(?!\d)")

for index, (section, page) in enumerate(zip(sections, pages), start=1):
    a_id = page["a_id"]
    heading = heading_re.search(section)
    assert heading, f"{a_id}: bad heading"
    assert int(heading.group(1)) == index, (a_id, heading.group(1))
    assert heading.group(2) == a_id.lower(), (a_id, heading.group(2))
    assert page_re.search(section).group(1) == a_id

    script = (WORK / f"{a_id}-script.md").read_text()
    body = script.split("\n", 1)[1]
    beats = [b.strip() for b in re.split(r"^\s*---\s*$", body, flags=re.M) if b.strip()]
    assert int(heading.group(4)) == len(beats), (a_id, heading.group(4), len(beats))

    rows = [int(x) for x in re.findall(r"^\s*\|\s*(\d+)\s*\|[^\n]*\|\s*$", section, re.M)]
    assert rows == list(range(1, len(beats) + 1)), (a_id, rows)

    known = set()
    known.add(page["screen"]["title"]["screen_item_id"])
    for group in page["screen"]["groups"]:
        for item in group["items"]:
            known.add(item["screen_item_id"])
    for relation in page["protected_relations"]:
        known.add(relation["relation_id"])
    known.update(rough_units.get(a_id, []))
    known.update(rough_media.get(a_id, []))

    refs = set(ref_re.findall(section))
    unknown = sorted(r for r in refs if r not in known)
    required = [r["relation_id"] for r in page["protected_relations"]]
    missing = [r for r in required if r not in refs]
    assert not unknown, f"{a_id}: unknown refs {unknown}"
    assert not missing, f"{a_id}: missing relations {missing}"

    custom = re.search(r"^\*\*额外复杂场景\*\*[：:]\s*(.+?)\s*$", section, re.M).group(1)
    assert re.fullmatch(r"`?none`?|.*proposed.*", custom), (a_id, custom)

    (WORK / f"{a_id}-outline.md").write_text(section + "\n")
    print(a_id, "OK", f"steps={len(beats)}", f"secs={heading.group(5)}",
          f"refs={sorted(refs)}")

print("outline candidates written")
