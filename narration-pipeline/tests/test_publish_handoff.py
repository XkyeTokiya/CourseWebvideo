import importlib.util
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "publish_handoff.py"
SPEC = importlib.util.spec_from_file_location("publish_handoff", SCRIPT)
PUBLISH = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(PUBLISH)


class PublishHandoffTest(unittest.TestCase):
    def test_cli_resolves_player_from_checkout_and_respects_override(self):
        fixtures = SCRIPT.parents[2] / ".tmp/tests/publish-handoff"
        fixtures.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(dir=fixtures) as temp:
            repo = Path(temp) / "checkout"
            pipeline = repo / "narration-pipeline"
            script = pipeline / "scripts" / SCRIPT.name
            script.parent.mkdir(parents=True)
            shutil.copyfile(SCRIPT, script)
            source = repo / "source"
            source.mkdir()
            name = "approved-spoken-text.txt"
            targets = [repo / "player", repo.parent / "player", repo / "custom"]
            outputs = []
            for target in targets:
                episode = target / "episodes/episode-99"
                episode.mkdir(parents=True)
                (episode / "project.json").write_text("{}")
                outputs.append(episode / "inputs" / name)

            def run(cwd, text, *args):
                (source / name).write_text(text)
                subprocess.run(
                    [sys.executable, str(script), "--episode", "episode-99",
                     "--source-dir", "source" if cwd == repo else "../source", *args],
                    cwd=cwd, check=True, capture_output=True, text=True,
                )

            run(repo, "preview", "--dry-run")
            self.assertFalse(any(output.exists() for output in outputs))
            run(repo, "root")
            self.assertFalse(outputs[1].exists(), "wrote to the sibling player outside the checkout")
            self.assertEqual(outputs[0].read_text(), "root")
            run(pipeline, "pipeline")
            self.assertEqual(outputs[0].read_text(), "pipeline")
            run(repo, "override", "--player-root", "custom")
            self.assertEqual(outputs[2].read_text(), "override")
            self.assertEqual(outputs[0].read_text(), "pipeline")

    def test_publish_copies_editorial_labels_in_spoken_text_and_a_page(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = root / "source"
            source.mkdir()
            player = root / "player"
            inputs = player / "episodes" / "episode-99" / "inputs"
            inputs.mkdir(parents=True)
            (inputs.parent / "project.json").write_text("{}", encoding="utf-8")
            text = "【视频标题】标题\n【开场导入】开场\n【正文讲解】正文\n【本期总结】总结"
            spoken = source / "approved-spoken-text.txt"
            spoken.write_text(text, encoding="utf-8")
            cover = source / "approved-cover-narration.txt"
            cover.write_text("封面口播测试文本。", encoding="utf-8")
            a_page = source / "episode-99-a-page.json"
            a_page.write_text(json.dumps({"pages": [{"a_id": "A001", "nx": text}]}, ensure_ascii=False), encoding="utf-8")
            cover_report = source / "episode-99-cover-narration-validation.json"
            cover_report.write_text(json.dumps({"failures": []}), encoding="utf-8")

            self.assertEqual(len(PUBLISH.publish(source, player, "episode-99", dry_run=True)), 4)
            PUBLISH.publish(source, player, "episode-99")
            self.assertEqual((inputs / spoken.name).read_text(encoding="utf-8"), text)
            self.assertEqual((inputs / cover.name).read_text(encoding="utf-8"), "封面口播测试文本。")
            self.assertEqual(json.loads((inputs / a_page.name).read_text(encoding="utf-8"))["pages"][0]["nx"], text)
            self.assertTrue((inputs / cover_report.name).is_file())


if __name__ == "__main__":
    unittest.main()
