"""Normalize a Stage 1 draft into approved body text and optional cover narration."""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

try:
    from verify_compilation import split_stage1_output
except ImportError:  # pragma: no cover - CLI 与脚本同目录，正常执行不会进入该分支
    split_stage1_output = None  # type: ignore[assignment]


def _write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_name(f".{path.name}.tmp")
    temporary.write_text(content, encoding="utf-8")
    temporary.replace(path)


def main() -> int:
    parser = argparse.ArgumentParser(description="Split a Stage 1 draft into approved spoken text and cover narration.")
    parser.add_argument("--input", type=Path, required=True, help="Stage 1 draft with 3 or 4 sections")
    parser.add_argument("--approved-text-out", type=Path, required=True, help="Write the body approved text")
    parser.add_argument("--cover-narration-out", type=Path, help="Write the cover narration when the draft has it")
    args = parser.parse_args()
    if split_stage1_output is None:
        print(json.dumps({"failures": ["NORMALIZER_UNAVAILABLE"]}, ensure_ascii=False))
        return 2
    try:
        text = args.input.read_text(encoding="utf-8")
        parts = split_stage1_output(text)
    except (OSError, ValueError) as error:
        print(json.dumps({"failures": [str(error)]}, ensure_ascii=False))
        return 1

    _write(args.approved_text_out, parts["body"] + "\n")
    cover_path = None
    if parts["cover"] is not None:
        if args.cover_narration_out is None:
            print(json.dumps({"failures": ["COVER_OUTPUT_REQUIRED"]}, ensure_ascii=False))
            return 1
        _write(args.cover_narration_out, parts["cover"] + "\n")
        cover_path = str(args.cover_narration_out)
    print(json.dumps({
        "approved_text": str(args.approved_text_out),
        "cover_narration": cover_path,
        "title": parts["title"],
    }, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
