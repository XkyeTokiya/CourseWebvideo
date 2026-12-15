"""Read-only checks for the course inventory and root navigation. Python 3."""
from collections import Counter
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import runpy
import sys
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


class Pipeline(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.files = []
        self.in_file = False
        self.section = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "section":
            self.section = attrs.get("id")
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
        if self.section == "upstream" and tag == "span" and "pfile" in attrs.get("class", "").split():
            self.in_file = True

    def handle_data(self, data):
        if self.in_file:
            self.files.append(data.strip())

    def handle_endtag(self, tag):
        if tag == "section":
            self.section = None
        if tag == "span":
            self.in_file = False


def navigation(root, formal):
    page = Pipeline()
    page.feed((root / "production-pipeline.html").read_text(encoding="utf-8"))
    expected = Counter(pattern.format(episode="episode-XX") for pattern in formal)
    listed = Counter(page.files)
    for name in expected - listed:
        yield f"production-pipeline.html 发布清单缺项 {name}"
    for name in listed - expected:
        yield f"production-pipeline.html 发布清单多余或重复 {name}"
    links = {"production-pipeline.html": page.links}
    scripts = json.loads((root / "player/package.json").read_text(encoding="utf-8"))["scripts"]
    for doc in ("README.md", "CLAUDE.md"):
        body = (root / doc).read_text(encoding="utf-8")
        links[doc] = re.findall(r'\]\(([^)]+)\)', body)
        for cmd in sorted(set(re.findall(r'(?:^|`)pnpm (?:--silent )?([a-zA-Z0-9_:-]+)', body, re.M))):
            if cmd != "install" and cmd not in scripts:
                yield f"{doc} 找不到 player 命令 pnpm {cmd}"
    for doc, targets in links.items():
        for target in targets:
            url = urlsplit(target)
            if url.scheme or url.netloc:
                continue
            path = root / (unquote(url.path) or doc)
            if not path.exists():
                yield f"{doc} 找不到 {target}"
            elif url.fragment:
                anchor = unquote(url.fragment)
                if path.suffix == ".html":
                    ok = anchor in page.ids
                else:
                    headings = re.findall(r'^#+ +(.+)$', path.read_text(encoding="utf-8"), re.M)
                    ok = any(re.sub(r'[^\w -]', '', h.lower()).replace(' ', '-') == anchor for h in headings)
                if not ok:
                    yield f"{doc} 找不到锚点 {target}"


def inventory(root, formal):
    tasks = Counter()
    for path in (root / "narration-pipeline/episodes").glob("*/*-task-package.md"):
        match = re.match(r"(episode-[0-9]{2})-", path.name)
        if match:
            tasks[match[1]] += 1
        else:
            yield f"无法识别任务包 {path.name}"
    base = root / "player/episodes"
    courses = {p.name for p in base.iterdir() if p.is_dir() and re.fullmatch(r"episode-[0-9]{2}", p.name)}
    others = sorted(p.name for p in base.iterdir() if p.is_dir() and p.name not in courses)
    print(f"冻结任务包 {sum(tasks.values())} | 编号课程 {len(courses)} | 单独列出 {', '.join(others)}")
    states = Counter()
    complete = 0
    expected = {f"episode-{n:02d}" for n in range(1, 52)}
    for key in sorted(expected | courses | set(tasks)):
        if key not in expected:
            yield f"{key} 超出当前 51 集课程范围，请核对课程架构"
        if tasks[key] != 1:
            yield f"{key} 任务包数量 {tasks[key]}"
        folder = base / key
        try:
            project = json.loads((folder / "project.json").read_text(encoding="utf-8"))
        except (OSError, ValueError) as error:
            yield f"{key} 无法读取 project.json · {error}"
            continue
        if not isinstance(project, dict) or project.get("id") != key:
            yield f"{key} project.json 标识不匹配"
            continue
        status = project.get("status")
        if status not in ("planned", "in-progress", "ready"):
            yield f"{key} 状态异常 {status}"
            continue
        states[status] += 1
        if status != "planned" and not (folder / "src/entry.tsx").is_file():
            yield f"{key} 缺少 src/entry.tsx"
        plans = [(folder / name).is_file() for name in ("script.md", "outline.md")]
        if any(plans) and not all(plans):
            yield f"{key} 计划文件不成对，请用 runner 诊断"
        names = [f.format(episode=key) for f in formal]
        missing = [name for name in names if not (folder / "inputs" / name).is_file()]
        if not missing:
            complete += 1
        elif status != "planned" or len(missing) < len(names):
            print(f"提示 {key} 按新发布清单尚缺 {', '.join(missing)}")
    print(f"编号课程状态 {dict(states)} | 发布文件齐备 {complete}/{len(courses)}（仅核对文件存在）")


def main():
    formal = runpy.run_path(str(ROOT / "narration-pipeline/scripts/publish_handoff.py"))["FORMAL_NAMES"]
    errors = [*inventory(ROOT, formal), *navigation(ROOT, formal)]
    for message in errors:
        print(message, file=sys.stderr)
    print(f"目录与根文档检查发现 {len(errors)} 项错误。未检查内容、批准或播放效果。")
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(main())
