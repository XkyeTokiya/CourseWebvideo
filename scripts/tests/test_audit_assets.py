from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from scripts.audit_assets import ROOT, duplicates, files, group


class AssetsTest(unittest.TestCase):
    def test_exclusions_and_same_size(self):
        base = ROOT / ".tmp/tests"
        base.mkdir(parents=True, exist_ok=True)
        with TemporaryDirectory(dir=base) as tmp:
            root = Path(tmp)
            for name in (".tmp/archives", ".git", ".aws", ".codex"):
                folder = root / name
                folder.mkdir(parents=True)
                (folder / "hidden").touch()
            for name, data in (("a.png", b"A"), ("b.png", b"A"), ("c.png", b"B")):
                (root / name).write_bytes(data)
            found = list(files(root))
            self.assertEqual(len(found), 3)
            self.assertEqual(list(duplicates(root, found)), [(1, [Path("a.png"), Path("b.png")])])

    def test_reference_separate_from_courses(self):
        self.assertEqual(group(Path("player/episodes/episode-design-reference/src/file.ts")),
                         "player/episodes/episode-design-reference")
        self.assertEqual(group(Path("player/episodes/episode-01/media/audio/cover/1.mp3")),
                         "player/episodes/*/media")
