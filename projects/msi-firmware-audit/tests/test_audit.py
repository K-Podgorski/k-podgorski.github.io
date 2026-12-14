import hashlib
import tempfile
import unittest
import zipfile
from pathlib import Path
from audit import inspect

class AuditTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path = Path(self.tmp.name) / "sample.bin"

    def test_digest_and_size(self):
        self.path.write_bytes(b"abc")
        result = inspect(self.path, hashlib.sha256(b"abc").hexdigest())
        self.assertEqual(result["size_bytes"], 3)
        self.assertTrue(result["matches_expected_sha256"])

    def test_mismatch(self):
        self.path.write_bytes(b"abc")
        self.assertFalse(inspect(self.path, "0"*64)["matches_expected_sha256"])

    def test_empty(self):
        self.path.write_bytes(b"")
        self.assertEqual(inspect(self.path)["entropy_bits_per_byte"], 0)

    def test_uniform(self):
        self.path.write_bytes(bytes(range(256)))
        self.assertEqual(inspect(self.path)["entropy_bits_per_byte"], 8)

    def test_zip_metadata_without_extraction(self):
        with zipfile.ZipFile(self.path, "w") as z:
            z.writestr("synthetic.txt", "test")
        r = inspect(self.path)
        self.assertEqual(r["file_format_hint"], "ZIP")
        self.assertEqual(r["zip_entries"][0]["name"], "synthetic.txt")
        self.assertFalse((self.path.parent / "synthetic.txt").exists())

    def test_invalid_digest(self):
        self.path.write_bytes(b"test")
        with self.assertRaises(ValueError):
            inspect(self.path, "bad")

if __name__ == "__main__":
    unittest.main()
