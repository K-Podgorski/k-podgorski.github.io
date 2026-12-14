"""Read-only metadata triage for authorized offline artifacts."""
import argparse
import hashlib
import json
import math
from collections import Counter
from pathlib import Path
import zipfile
import re

def inspect(path, expected=None):
    path = Path(path)
    if expected is not None and not re.fullmatch(r"[0-9a-fA-F]{64}", expected):
        raise ValueError("Expected SHA-256 must be exactly 64 hexadecimal characters")
    h = hashlib.sha256()
    counts = Counter()
    n = 0
    with path.open("rb") as f:
        header = f.read(8)
        f.seek(0)
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
            counts.update(chunk)
            n += len(chunk)
    digest = h.hexdigest()
    entropy = -sum((c/n)*math.log2(c/n) for c in counts.values()) if n else 0.0
    is_zip = zipfile.is_zipfile(path)
    kind = "ZIP" if is_zip else "ELF" if header.startswith(b"\x7fELF") else "PE-like" if header.startswith(b"MZ") else "unknown"
    result = {
        "name": path.name,
        "size_bytes": n,
        "sha256": digest,
        "matches_expected_sha256": None if expected is None else digest == expected.lower(),
        "file_format_hint": kind,
        "entropy_bits_per_byte": round(entropy, 4),
        "interpretation": "Metadata only; no vulnerability or authenticity conclusion.",
    }
    if is_zip:
        with zipfile.ZipFile(path) as z:
            result["zip_entry_count"] = len(z.infolist())
            result["zip_entries"] = [{"name": i.filename, "size_bytes": i.file_size,
                                      "compressed_bytes": i.compress_size}
                                     for i in z.infolist()[:100]]
            result["zip_listing_truncated"] = len(z.infolist()) > 100
    return result

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("sample", type=Path)
    p.add_argument("--expected-sha256")
    p.add_argument("--output", type=Path)
    a = p.parse_args()
    try:
        if a.output and a.output.resolve() == a.sample.resolve():
            raise ValueError("Output must not overwrite the source artifact")
        report = inspect(a.sample, a.expected_sha256)
        data = json.dumps(report, indent=2) + "\n"
        if a.output:
            with a.output.open("x", encoding="utf-8") as f:
                f.write(data)
        else:
            print(data, end="")
        return 2 if report["matches_expected_sha256"] is False else 0
    except (OSError, ValueError, zipfile.BadZipFile) as e:
        p.error(str(e))

if __name__ == "__main__":
    raise SystemExit(main())
