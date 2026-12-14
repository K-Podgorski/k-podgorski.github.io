# MSI Modern MD342CQP · Firmware security review

**Status: awaiting a model-specific firmware image.** The monitor reports **FW 019**. MSI support has been contacted. No firmware has been installed, extracted or tested.

## Why this monitor?

[Research by Xusheng Li](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html) reported exposed HDCP credentials in updates for 11 MSI models. The published examples do not identify the MD342CQP. Does the evidence apply to this display? **That remains unknown.** HDCP 2.3 support alone does not establish exposure.

The [MSI support page](https://www.msi.com/Business-Productivity-Monitor/Modern-MD342CQP/support#firmware) listed an installation guide and an updater at the time of review, but no separate image for this model. A driver or updater is not a substitute for the firmware under review.

## What you can reproduce now

The Python tool reads local files without running them. It reports SHA-256, byte count, a format hint and Shannon entropy. For ZIP archives, it lists up to 100 entries without extracting them. Six tests cover synthetic inputs, including a checksum mismatch. No device or third-party packages are needed.

Run from this directory with Python 3.10+:

```bash
python3 -m unittest discover -s tests -v
python3 audit.py evidence/synthetic-report.json
```

The second command inspects the JSON file itself. To reproduce the [sample report](evidence/synthetic-report.json) from its synthetic input, run:

```bash
python3 -c "from pathlib import Path; Path('synthetic-firmware-audit-demo.bin').write_bytes(b'SYNTHETIC DEMO - NOT VENDOR FIRMWARE\\n' * 8)"
python3 audit.py synthetic-firmware-audit-demo.bin
```

A matching hash establishes consistency with a reference, not authenticity on its own. High entropy is not proof of encryption. This utility does not detect vulnerabilities.

## Evidence and next steps

- [Assessment and source register](docs/initial-assessment.md)
- [AI review protocol](docs/ai-review.md) — proposed workflow for reviewing sanitised metadata, not a completed AI analysis of the device.
- [Vendor enquiry template](docs/vendor-enquiry.md)
- [Original starter ZIP](MSI-Firmware-Audit-Portfolio.zip) — preserved as prepared before FW 019 was recorded. The notes in this directory reflect the later update.

If a suitable image becomes available, confirm the model and vendor reference before inspecting an offline copy. Keep raw firmware, serial numbers and private correspondence out of the repository. No flashing, key recovery or DRM circumvention is in scope.
