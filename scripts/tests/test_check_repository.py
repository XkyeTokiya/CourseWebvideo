"""Run from the repository root with python3 -B -m unittest discover -s scripts/tests."""
from contextlib import redirect_stdout
from io import StringIO
import json
from pathlib import Path
import tempfile
import unittest

from scripts.check_repository import ROOT, inventory, navigation


class RepositoryTest(unittest.TestCase):
    def setUp(self):
        parent = ROOT / ".tmp/tests"
        parent.mkdir(parents=True, exist_ok=True)
        temp = tempfile.TemporaryDirectory(dir=parent)
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.base = self.root / "player/episodes"
        self.tasks = self.root / "narration-pipeline/episodes/module"
        self.tasks.mkdir(parents=True)
        for n in range(1, 52):
            key = f"episode-{n:02d}"
            (self.tasks / f"{key}-sample-task-package.md").touch()
            folder = self.base / key
            folder.mkdir(parents=True)
            (folder / "project.json").write_text(json.dumps({"id": key, "status": "planned"}))
        self.first = self.base / "episode-01"

    def scan(self):
        with redirect_stdout(StringIO()) as log:
            errors = list(inventory(self.root, ("body.txt", "cover.txt")))
        return errors, log.getvalue()

    def test_planned_and_reference(self):
        for name in ("episode-design-reference", "_shared"):
            (self.base / name).mkdir()
        errors, log = self.scan()
        self.assertFalse(errors)
        self.assertIn("编号课程 51", log)

    def test_duplicate_and_missing_task(self):
        (self.tasks / "episode-01-extra-task-package.md").touch()
        (self.tasks / "episode-02-sample-task-package.md").unlink()
        self.assertEqual(self.scan()[0], ["episode-01 任务包数量 2", "episode-02 任务包数量 0"])

    def test_missing_project_and_incomplete_plan(self):
        (self.first / "script.md").touch()
        (self.base / "episode-02/project.json").unlink()
        errors, _ = self.scan()
        self.assertIn("计划文件不成对", errors[0])
        self.assertIn("无法读取 project.json", errors[1])

    def test_legacy_cover_warns_and_missing_entry_fails(self):
        (self.first / "project.json").write_text('{"id":"episode-01","status":"ready"}')
        (self.first / "inputs").mkdir()
        (self.first / "inputs/body.txt").touch()
        errors, log = self.scan()
        self.assertEqual(errors, ["episode-01 缺少 src/entry.tsx"])
        self.assertIn("尚缺 cover.txt", log)

    def test_navigation(self):
        (self.root / "player/package.json").write_text('{"scripts":{"dev":"vite"}}')
        (self.root / "README.md").write_text("[link](missing.md)\npnpm dev\npnpm typo\n", encoding="utf-8")
        (self.root / "CLAUDE.md").write_text("# 说明\n[入口](#说明)", encoding="utf-8")
        (self.root / "production-pipeline.html").write_text(
            '<a href="#missing">link</a><section id="upstream">'
            '<span class="pfile">body.txt</span><span class="pfile">body.txt</span></section>'
        )
        errors = list(navigation(self.root, ("body.txt", "cover.txt")))
        self.assertEqual(len(errors), 5)
        for token in ("missing.md", "#missing", "typo", "body.txt", "cover.txt"):
            self.assertTrue(any(token in error for error in errors))


if __name__ == "__main__":
    unittest.main()
