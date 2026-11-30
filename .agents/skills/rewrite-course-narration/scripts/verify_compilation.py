from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

try:
    from a_page_contract import SCHEMA_VERSION, canonicalize_approved_text, parse_task_package, structured_errors, validate_a_page, validate_compile_trace
except ImportError:  # pragma: no cover - CLI 与脚本同目录，正常执行不会进入此分支
    SCHEMA_VERSION = "courseplay-a-page/v6"  # type: ignore[assignment]
    canonicalize_approved_text = None  # type: ignore[assignment]
    parse_task_package = None  # type: ignore[assignment]
    structured_errors = None  # type: ignore[assignment]
    validate_a_page = None  # type: ignore[assignment]
    validate_compile_trace = None  # type: ignore[assignment]


def _trim_blank_edge_lines(text: str) -> str:
    lines = text.split("\n")
    while lines and not lines[0].strip():
        lines.pop(0)
    while lines and not lines[-1].strip():
        lines.pop()
    return "\n".join(lines)


HEADINGS_LEGACY = ("【视频标题】", "【开场导入】", "【正文讲解】")
HEADINGS_WITH_COVER = ("【视频标题】", "【封面口播】", "【开场导入】", "【正文讲解】")


def split_stage1_output(text: str) -> dict[str, str | None]:
    """把 Stage 1 输出拆成 title / cover / body 三部分。

    支持带【封面口播】的四节格式与旧三节格式。四节时 body = 开场导入 + 正文讲解，
    cover = 封面口播；三节时 cover 为 None。统一 LF、去除各节首尾空行，保留内部文本。
    封面口播的字段与验收规则见 cover-narration-v1-author-contract.md。
    """
    normalized = text.replace("\r\n", "\n").replace("\r", "\n")
    if any(line.strip() == "---" for line in normalized.split("\n")):
        raise ValueError("STEP_SEPARATOR_FORBIDDEN")

    with_cover = "【封面口播】" in normalized
    headings = HEADINGS_WITH_COVER if with_cover else HEADINGS_LEGACY
    positions: list[int] = []
    for heading in headings:
        if normalized.count(heading) != 1:
            raise ValueError(f"HEADING_COUNT_INVALID:{heading}")
        positions.append(normalized.index(heading))
    if positions != sorted(positions):
        raise ValueError("HEADING_ORDER_INVALID")

    title = _trim_blank_edge_lines(normalized[positions[0] + len(headings[0]) : positions[1]])
    if with_cover:
        cover = _trim_blank_edge_lines(normalized[positions[1] + len(headings[1]) : positions[2]])
        opening = _trim_blank_edge_lines(normalized[positions[2] + len(headings[2]) : positions[3]])
        body_start = positions[3] + len(headings[3])
        if not cover:
            raise ValueError("COVER_SECTION_EMPTY")
    else:
        cover = None
        opening = _trim_blank_edge_lines(normalized[positions[1] + len(headings[1]) : positions[2]])
        body_start = positions[2] + len(headings[2])
    body = _trim_blank_edge_lines(normalized[body_start:])
    if not opening or not body:
        raise ValueError("SPOKEN_SECTION_EMPTY")
    return {"title": title or None, "cover": cover, "body": f"{opening}\n\n{body}"}


def canonicalize_stage1_output(text: str) -> str:
    """向后兼容入口：只返回正文批准稿；需要封面口播时使用 split_stage1_output。"""
    return split_stage1_output(text)["body"]


def _sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def _sanitize_public_report(value):
    if isinstance(value, str):
        return re.sub(r"(?<![A-Za-z0-9])B\d{2,3}(?!\d)", "redacted-compile-id", value)
    if isinstance(value, list):
        return [_sanitize_public_report(item) for item in value]
    if isinstance(value, dict):
        return {key: _sanitize_public_report(item) for key, item in value.items()}
    return value


def _cli_diagnostic(code: str, path: str, actual) -> dict:
    if structured_errors is None:
        return {"code": code, "path": path, "expected": "public A-page contract", "actual": actual, "message": "A-page tooling failure", "hint": "Report the tooling defect.", "contractSection": "tooling"}
    diagnostic = structured_errors([f"{code}:{path}"])[0]
    diagnostic["actual"] = actual
    return diagnostic


def _print_cli_failure(code: str, path: str, actual) -> None:
    print(json.dumps({"failures": [code], "errors": [_cli_diagnostic(code, path, actual)]}, ensure_ascii=False))


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify the canonical Courseplay A-page semantic handoff.")
    parser.add_argument("--approved-text", type=Path, required=True, help="Approved spoken text (canonicalized).")
    parser.add_argument("--compiled-json", type=Path, required=True, help="Courseplay A-page production JSON.")
    parser.add_argument(
        "--validation-profile",
        choices=["a-page-v6"],
        default="a-page-v6",
        help="Canonical validation profile.",
    )
    parser.add_argument("--task-package", type=Path, required=True, help="Frozen compile-time task package.")
    parser.add_argument("--compile-trace", type=Path, required=True, help="Work-only B-to-A compile trace.")
    parser.add_argument("--output", type=Path, required=True, help="Write the B-free production validation report.")
    args = parser.parse_args()

    if validate_a_page is None or validate_compile_trace is None or parse_task_package is None:
        _print_cli_failure("VALIDATOR_UNAVAILABLE", "validator", "unavailable")
        return 2
    try:
        approved = canonicalize_approved_text(args.approved_text.read_text(encoding="utf-8"))
        payload = json.loads(args.compiled_json.read_text(encoding="utf-8"))
        trace = json.loads(args.compile_trace.read_text(encoding="utf-8"))
        task_package = parse_task_package(args.task_package.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError, AttributeError) as exc:
        _print_cli_failure("READ_FAILED", "inputs", str(exc))
        return 2
    if not isinstance(payload, dict) or not isinstance(trace, dict):
        _print_cli_failure("JSON_OBJECT_REQUIRED", "json", {"payload": type(payload).__name__, "trace": type(trace).__name__})
        return 1
    expected_schema = SCHEMA_VERSION
    if payload.get("schema_version") != expected_schema:
        _print_cli_failure("VALIDATION_PROFILE_SCHEMA_MISMATCH", "compiled_json.schema_version", payload.get("schema_version"))
        return 1

    report = validate_a_page(approved_text=approved, payload=payload)
    coverage = validate_compile_trace(
        page_payload=payload,
        trace=trace,
        task_package=task_package,
    )
    report["compile_coverage"] = {
        "coverage_passed": coverage["coverage_passed"],
        "trace_sha256": _sha256(args.compile_trace),
    }
    report["input_integrity"] = {
        "task_package_sha256": _sha256(args.task_package),
        "approved_text_sha256": _sha256(args.approved_text),
        "a_page_sha256": _sha256(args.compiled_json),
    }
    report["failures"] = sorted(set(report["failures"] + coverage["failures"]))
    report["errors"] = report.get("errors", []) + coverage.get("errors", [])
    report = _sanitize_public_report(report)
    args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    if report["failures"]:
        print(json.dumps({"failures": report["failures"], "errors": report["errors"]}, ensure_ascii=False))
        return 1
    print(f"PASS {args.validation_profile}: A-page semantics, screen contract, Nx, timing, and compile coverage are valid")
    return 0


if __name__ == "__main__":
    sys.exit(main())
