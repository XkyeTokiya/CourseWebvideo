from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SKILL_ROOT = Path(__file__).resolve().parents[1]
SCRIPTS = SKILL_ROOT / "scripts"
sys.path.insert(0, str(SCRIPTS))

import normalize_stage1  # noqa: E402
import verify_cover_narration  # noqa: E402
from verify_compilation import split_stage1_output  # noqa: E402

EXAMPLE_EP48 = (SKILL_ROOT / "references" / "examples" / "cover-narration" / "episode-48.txt").read_text(encoding="utf-8").strip()
UNRELATED_BODY = "一件商品刚进厂，就在标识解析体系里登记了一个属于自己的编码。登记完成后，这条记录进入企业节点系统，后续还要经过治理与同步才能发挥作用。"


def four_section(cover: str = EXAMPLE_EP48) -> str:
    return (
        "【视频标题】\n企业节点数据如何同步与治理\n\n"
        f"【封面口播】\n{cover}\n\n"
        "【开场导入】\n一件商品刚进厂，就在标识解析体系里登记了一个属于自己的编码。\n\n"
        "【正文讲解】\n登记完成后，这条记录进入企业节点系统。\n"
    )


def three_section() -> str:
    return (
        "【视频标题】\n标题\n\n"
        "【开场导入】\n甲提出问题。\n\n"
        "【正文讲解】\n乙解释机制。\n"
    )


class SplitStage1OutputTests(unittest.TestCase):
    def test_four_sections_split_cover_and_body(self) -> None:
        parts = split_stage1_output(four_section())
        self.assertEqual(EXAMPLE_EP48, parts["cover"])
        self.assertTrue(parts["body"].startswith("一件商品刚进厂"))
        self.assertIn("登记完成后", parts["body"])
        self.assertNotIn("【封面口播】", parts["body"])

    def test_three_sections_still_supported_without_cover(self) -> None:
        parts = split_stage1_output(three_section())
        self.assertIsNone(parts["cover"])
        self.assertEqual("甲提出问题。\n\n乙解释机制。", parts["body"])

    def test_empty_cover_section_is_rejected(self) -> None:
        with self.assertRaisesRegex(ValueError, "COVER_SECTION_EMPTY"):
            split_stage1_output(four_section(cover="   "))

    def test_heading_order_and_separator_rules_are_kept(self) -> None:
        with self.assertRaisesRegex(ValueError, "HEADING_ORDER_INVALID"):
            split_stage1_output("【开场导入】\n甲。\n\n【正文讲解】\n乙。\n\n【视频标题】\n标题\n")
        with self.assertRaisesRegex(ValueError, "STEP_SEPARATOR_FORBIDDEN"):
            split_stage1_output(three_section().replace("乙解释机制。", "---\n乙解释机制。"))


class NormalizeStage1CliTests(unittest.TestCase):
    def run_cli(self, content: str, *, with_cover_out: bool) -> tuple[int, dict, Path]:
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        root = Path(temporary.name)
        source = root / "stage1.md"
        source.write_text(content, encoding="utf-8")
        body = root / "approved-spoken-text.txt"
        cover = root / "approved-cover-narration.txt"
        command = [sys.executable, str(SCRIPTS / "normalize_stage1.py"), "--input", str(source), "--approved-text-out", str(body)]
        if with_cover_out:
            command += ["--cover-narration-out", str(cover)]
        finished = subprocess.run(command, text=True, capture_output=True)
        payload = json.loads(finished.stdout) if finished.stdout.strip() else {}
        return finished.returncode, payload, root

    def test_four_section_draft_writes_both_files(self) -> None:
        code, payload, root = self.run_cli(four_section(), with_cover_out=True)
        self.assertEqual(0, code, payload)
        self.assertIn("登记完成后", (root / "approved-spoken-text.txt").read_text(encoding="utf-8"))
        self.assertEqual(EXAMPLE_EP48, (root / "approved-cover-narration.txt").read_text(encoding="utf-8").strip())

    def test_three_section_draft_writes_body_only(self) -> None:
        code, payload, root = self.run_cli(three_section(), with_cover_out=False)
        self.assertEqual(0, code, payload)
        self.assertIsNone(payload["cover_narration"])
        self.assertIn("甲提出问题", (root / "approved-spoken-text.txt").read_text(encoding="utf-8"))

    def test_four_section_draft_requires_cover_output(self) -> None:
        code, payload, root = self.run_cli(four_section(), with_cover_out=False)
        self.assertEqual(1, code)
        self.assertEqual(["COVER_OUTPUT_REQUIRED"], payload["failures"])


class CoverNarrationVerifierTests(unittest.TestCase):
    def validate(self, text: str, approved: str = UNRELATED_BODY, cover_json: dict | None = None) -> dict:
        return verify_cover_narration.validate_cover_narration(cover_text=text, approved_text=approved, cover_json=cover_json)

    def test_example_passes_with_expected_timing(self) -> None:
        result = self.validate(EXAMPLE_EP48)
        self.assertEqual([], result["failures"])
        self.assertEqual(70.0, result["timing"]["char_equivalent"])
        self.assertEqual(18, result["timing"]["target_seconds"])

    def test_empty_text_fails(self) -> None:
        self.assertIn("COVER_EMPTY", self.validate("   \n").get("failures", []))

    def test_multi_paragraph_fails(self) -> None:
        result = self.validate(EXAMPLE_EP48 + "\n\n第二段。")
        self.assertIn("COVER_MULTI_PARAGRAPH", result["failures"])

    def test_marker_fails(self) -> None:
        self.assertIn("COVER_MARKER_FORBIDDEN", self.validate("## 封面\n" + EXAMPLE_EP48)["failures"])

    def test_internal_id_fails(self) -> None:
        self.assertIn("COVER_INTERNAL_ID", self.validate(EXAMPLE_EP48 + "（A001）")["failures"])

    def test_too_short_and_too_long_fail(self) -> None:
        self.assertTrue(any(code.startswith("COVER_TOO_SHORT") for code in self.validate("企业节点。")["failures"]))
        long_text = "企业节点需要" + "持续维护数据并同步给上级节点，" * 8 + "最终完成治理。"
        self.assertTrue(any(code.startswith("COVER_TOO_LONG") for code in self.validate(long_text)["failures"]))

    def test_forbidden_expression_fails(self) -> None:
        failures = self.validate(EXAMPLE_EP48 + "本期视频讲解这些内容。")["failures"]
        self.assertTrue(any(code.startswith("COVER_FORBIDDEN_EXPRESSION") for code in failures))

    def test_duplicate_with_approved_text_fails(self) -> None:
        approved = "一件商品刚进厂，就在标识解析体系里登记了一个属于自己的编码。登记完成后，这条记录进入企业节点系统。"
        failures = self.validate(EXAMPLE_EP48 + "登记完成后，这条记录进入企业节点系统。", approved)["failures"]
        self.assertTrue(any(code.startswith("COVER_DUPLICATE_WITH_APPROVED_TEXT") for code in failures))

    def test_warnings_for_recommended_range_numbering_and_title(self) -> None:
        outside = "企业节点里的注册数据、业务数据、元数据和主数据看起来是几件不同的事，但真正要回答的是同一件事：谁在什么条件下能拿到准确、可追溯的数据。数据进到节点以后，真正的难题才刚刚开始。"
        result = self.validate(outside)
        self.assertEqual([], result["failures"])
        self.assertIn("COVER_OUTSIDE_RECOMMENDED_RANGE:21s", result["warnings"])
        numbered = self.validate("模块五讲企业节点数据管理。" + EXAMPLE_EP48)
        self.assertIn("COVER_NUMBER_RECITATION", numbered["warnings"])
        titled = self.validate(EXAMPLE_EP48 + "企业节点数据管理，是这一期的主题。", cover_json={"point": {"title": "企业节点数据管理"}})
        self.assertIn("COVER_TITLE_VERBATIM", titled["warnings"])


if __name__ == "__main__":
    unittest.main()
