"""Black-box verifier for cover-narration/v1 (cover spoken text)."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

try:
    from a_page_contract import compute_timing
except ImportError:  # pragma: no cover - 与 a_page_contract 同目录，正常执行不会进入该分支
    compute_timing = None  # type: ignore[assignment]

CONTRACT = "cover-narration/v1"
HARD_MIN_SECONDS = 10
HARD_MAX_SECONDS = 22
RECOMMENDED_MIN_SECONDS = 12
RECOMMENDED_MAX_SECONDS = 20
DUPLICATE_MIN_CHARS = 20

FORBIDDEN_EXPRESSIONS = (
    "本章讲到", "这个知识点", "该知识点", "我们要掌握", "考试需要注意",
    "下面我们来学习", "本期视频", "本视频", "视频中", "总结一下本期",
    "下面进入第二部分", "后面我们会继续讲", "这个留到后面讲", "后面还会讲",
    "下一期", "后续再", "本质上", "底层逻辑", "归根结底", "一句话总结",
    "赋能", "抓手", "生态", "闭环", "首先", "其次",
    "教材", "课程资料", "任务包", "画面", "镜头", "素材", "图示",
    "制作说明", "审核报告", "待补", "另行制作",
)
MARKERS = ("---", "<!--", "## ", "# ")
NUMBER_PATTERN = re.compile(r"(模块|任务|知识点|第)\s*[一二三四五六七八九十\d]+|\d+\.\d+")
INTERNAL_ID_PATTERN = re.compile(r"(?<![A-Za-z0-9-])[ABSGRCME]\d{3}(?!\d)")


def _sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def _normalize(text: str) -> str:
    return text.replace("\r\n", "\n").replace("\r", "\n").lstrip("\ufeff")


def _longest_common_substring(a: str, b: str) -> str:
    a = re.sub(r"\s+", "", a)
    b = re.sub(r"\s+", "", b)
    if not a or not b:
        return ""
    previous = [0] * (len(b) + 1)
    best = 0
    end = 0
    for i in range(1, len(a) + 1):
        current = [0] * (len(b) + 1)
        character = a[i - 1]
        for j in range(1, len(b) + 1):
            if character == b[j - 1]:
                current[j] = previous[j - 1] + 1
                if current[j] > best:
                    best = current[j]
                    end = i
        previous = current
    return a[end - best : end]


def validate_cover_narration(*, cover_text: str, approved_text: str, cover_json: dict | None) -> dict:
    text = _normalize(cover_text).strip()
    failures: list[str] = []
    warnings: list[str] = []
    checks: dict = {}

    if not text:
        failures.append("COVER_EMPTY")
        timing = {"char_equivalent": 0, "min_seconds": 0, "target_seconds": 0, "max_seconds": 0}
        return {"timing": timing, "checks": checks, "warnings": warnings, "failures": failures}

    if "\n" in text or "\r" in text:
        failures.append("COVER_MULTI_PARAGRAPH")
    if any(marker in text for marker in MARKERS) or text.lstrip().startswith(("【", "#")):
        failures.append("COVER_MARKER_FORBIDDEN")
    if INTERNAL_ID_PATTERN.search(text):
        failures.append("COVER_INTERNAL_ID")

    expressions = [expression for expression in FORBIDDEN_EXPRESSIONS if expression in text]
    if expressions:
        failures.extend(f"COVER_FORBIDDEN_EXPRESSION:{expression}" for expression in expressions)
    checks["forbidden_expressions"] = expressions

    timing = compute_timing(text) if compute_timing is not None else None
    if timing is None:
        failures.append("COVER_VALIDATOR_UNAVAILABLE")
        timing = {"char_equivalent": 0, "min_seconds": 0, "target_seconds": 0, "max_seconds": 0}
    target = timing["target_seconds"]
    if target < HARD_MIN_SECONDS:
        failures.append(f"COVER_TOO_SHORT:{target}s")
    if target > HARD_MAX_SECONDS:
        failures.append(f"COVER_TOO_LONG:{target}s")
    if HARD_MIN_SECONDS <= target <= HARD_MAX_SECONDS and not (RECOMMENDED_MIN_SECONDS <= target <= RECOMMENDED_MAX_SECONDS):
        warnings.append(f"COVER_OUTSIDE_RECOMMENDED_RANGE:{target}s")
    if NUMBER_PATTERN.search(text):
        warnings.append("COVER_NUMBER_RECITATION")

    approved_normalized = re.sub(r"\s+", "", approved_text)
    duplicate = _longest_common_substring(text, approved_text)
    if len(duplicate) >= DUPLICATE_MIN_CHARS:
        failures.append(f"COVER_DUPLICATE_WITH_APPROVED_TEXT:{duplicate}")
    checks["duplicate_with_approved_text"] = {"duplicated": len(duplicate) >= DUPLICATE_MIN_CHARS, "longest_common_substring": duplicate}

    checks["cover_json_checked"] = cover_json is not None
    if cover_json is None:
        warnings.append("COVER_JSON_NOT_CHECKED")
    else:
        title = cover_json.get("point", {}).get("title", "") if isinstance(cover_json, dict) else ""
        if isinstance(title, str) and title.strip() and re.sub(r"\s+", "", title) in re.sub(r"\s+", "", text):
            warnings.append("COVER_TITLE_VERBATIM")

    checks["single_paragraph"] = "\n" not in text
    checks["approved_text_length"] = len(approved_normalized)
    return {"timing": timing, "checks": checks, "warnings": warnings, "failures": failures}


def _read(path: Path, label: str) -> str:
    try:
        return path.read_text(encoding="utf-8")
    except OSError as error:
        print(json.dumps({"failures": [f"READ_FAILED:{label}"], "errors": [str(error)]}, ensure_ascii=False))
        raise SystemExit(2)


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify a Courseplay cover narration against cover-narration/v1.")
    parser.add_argument("--episode", required=True)
    parser.add_argument("--task-package", type=Path, required=True)
    parser.add_argument("--approved-text", type=Path, required=True)
    parser.add_argument("--cover-narration", type=Path, required=True)
    parser.add_argument("--cover-json", type=Path)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()

    if not re.fullmatch(r"episode-[0-9]{2}", args.episode):
        print(json.dumps({"failures": ["EPISODE_ID_INVALID"], "errors": [f"episode={args.episode}"]}, ensure_ascii=False))
        return 2

    task_package_text = _read(args.task_package, "task_package")
    approved_text = _read(args.approved_text, "approved_text")
    cover_text = _read(args.cover_narration, "cover_narration")
    cover_json = None
    cover_json_text = None
    if args.cover_json is not None:
        cover_json_text = _read(args.cover_json, "cover_json")
        try:
            cover_json = json.loads(cover_json_text)
        except json.JSONDecodeError:
            print(json.dumps({"failures": ["COVER_JSON_INVALID"], "errors": [str(args.cover_json)]}, ensure_ascii=False))
            return 2

    result = validate_cover_narration(cover_text=cover_text, approved_text=approved_text, cover_json=cover_json)
    result["failures"] = sorted(set(result["failures"]))
    result["warnings"] = sorted(set(result["warnings"]))
    report = {
        "contract": CONTRACT,
        "episode_id": args.episode,
        "document_kind": "production",
        "timing": result["timing"],
        "checks": result["checks"],
        "warnings": result["warnings"],
        "failures": result["failures"],
        "input_integrity": {
            "task_package_sha256": _sha256(args.task_package),
            "approved_text_sha256": _sha256(args.approved_text),
            "cover_narration_sha256": _sha256(args.cover_narration),
            "cover_json_sha256": _sha256(args.cover_json) if args.cover_json is not None else None,
        },
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    if report["failures"]:
        print(json.dumps({"contract": CONTRACT, "failures": report["failures"], "warnings": report["warnings"], "timing": report["timing"]}, ensure_ascii=False))
        return 1
    print(f"PASS {CONTRACT}: cover narration format, length, red lines, and duplication are valid")
    return 0


if __name__ == "__main__":
    sys.exit(main())
