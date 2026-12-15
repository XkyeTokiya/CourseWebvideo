"""Read-only working tree inventory. Never descend into local archives or symlinks."""
from collections import Counter, defaultdict
from hashlib import sha256
import os
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
EXCLUDE = {".git", ".aws", ".codex", ".tmp/archives"}
MEDIA = {".jpg", ".jpeg", ".png", ".webp", ".svg", ".mp3", ".wav", ".mp4", ".webm", ".m4a", ".mov", ".gif"}


def group(path):
    parts = path.parts
    if len(parts) == 1:
        return "(root)"
    if parts[:2] == ("player", "episodes") and len(parts) >= 4:
        if parts[2] in {"_shared", "episode-design-reference"}:
            return "/".join(parts[:3])
        if parts[3] in {"inputs", "media", "src", ".handoffs"}:
            return f"player/episodes/*/{parts[3]}"
        return "player/episodes/* (metadata & plans)"
    if parts[0] in {".tmp", "player", "docs", "generated", "narration-pipeline"} and len(parts) >= 3:
        return "/".join(parts[:2])
    return parts[0]


def files(root):
    def fail(error):
        raise error

    for folder, dirs, names in os.walk(root, onerror=fail):
        base = Path(folder)
        dirs[:] = [d for d in dirs if (base / d).relative_to(root).as_posix() not in EXCLUDE
                   and not (base / d).is_symlink()]
        for name in names:
            file = base / name
            relative = file.relative_to(root)
            if relative.as_posix() not in EXCLUDE and not file.is_symlink() and file.is_file():
                yield relative, file.stat().st_size


def digest(file):
    value = sha256()
    with file.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            value.update(block)
    return value.hexdigest()


def duplicates(root, candidates):
    sizes = defaultdict(list)
    for file, size in candidates:
        if size and file.suffix.lower() in MEDIA:
            sizes[size].append(file)
    for size, paths in sizes.items():
        if len(paths) < 2:
            continue
        hashes = defaultdict(list)
        for file in paths:
            hashes[digest(root / file)].append(file)
        for matches in hashes.values():
            if len(matches) > 1:
                yield size, sorted(matches)


def main():
    tracked = {Path(os.fsdecode(p)) for p in subprocess.check_output(
        ["git", "ls-files", "-z", "--cached"], cwd=ROOT).split(b"\0") if p}
    rows = defaultdict(Counter)
    media = []
    for path, size in files(ROOT):
        key = group(path)
        rows[key].update(files=1, size=size, tracked=int(path in tracked))
        if path in tracked or key == "player/episodes/*/media":
            media.append((path, size))
    print("位置\t文件\t已跟踪\tMiB")
    total = Counter()
    for key, row in sorted(rows.items()):
        total.update(row)
        print(f"{key}\t{row['files']}\t{row['tracked']}\t{row['size']/2**20:.2f}")
    print(f"合计\t{total['files']}\t{total['tracked']}\t{total['size']/2**20:.2f}")
    print("按文件逻辑大小计数。排除 Git、私有配置目录 .aws/.codex、本地封存包和符号链接。")
    print("同内容媒体（仅已跟踪文件与编号实例 media/，不可据此删除）")
    groups = sorted(duplicates(ROOT, media), reverse=True)
    for size, paths in groups:
        print(size, *(p.as_posix() for p in paths), sep="\t")
    extra = sum(size * (len(paths) - 1) for size, paths in groups)
    print(f"相同内容 {len(groups)} 组，额外副本逻辑大小 {extra/2**20:.2f} MiB")


if __name__ == "__main__":
    main()
