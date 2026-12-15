# MSI monitor firmware security review

**Status (15 December 2026):** initial static analysis of an MSI Optix MAG274QRF V015 firmware sample completed in the isolated RE-Lab; scaler and processor architecture remain unconfirmed. The original target, MSI Modern MD342CQP (reported **FW 019**), still awaits a model-specific firmware image. This is a defensive educational portfolio project, not a vulnerability disclosure.

## Research targets

| Device | Current evidence |
|---|---|
| MSI Modern MD342CQP | Owner's monitor, FW 019 reported; no model-specific image acquired, no security conclusion. |
| MSI Optix MAG274QRF | V015 binary and four EDID files examined offline; no independent vulnerability finding. |
| MSI MAG274QRF-QD, G273QF, G273QPF | Related PCB design leads; populated scaler and architecture unverified. |
| Gigabyte M27Q | Comparative board and supplier research only; no binary analysed. |

## Why this project?

[Research by Xusheng Li](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html) reported exposed HDCP credentials in updates across multiple manufacturers, including MSI models. The published examples do not establish whether MD342CQP is affected. HDCP 2.3 support alone does not establish exposure.

The [MSI MD342CQP support page](https://www.msi.com/Business-Productivity-Monitor/Modern-MD342CQP/support#firmware) listed an installation guide and an updater at the time of initial review, but no separate image for this model. A driver or updater is not a substitute for a verified firmware artifact. MSI support has been contacted.

## Latest lab results — 15 December 2026

- Offline transfer integrity checked with SHA-256; six existing Python tests passed in RE-Lab.
- MAG274QRF main binary: 2 MiB, global Shannon entropy 5.2233 bits/byte; 163 of 512 4 KiB blocks consist entirely of 0xFF.
- Four EDID files: eight of eight block checksums valid, common product ID 0x3CA8.
- Ghidra 12.2 raw-data import completed; DATA-only language is a placeholder, not a confirmed CPU architecture.
- Related MSI PCB markings and Gigabyte M27Q board variants documented. AmTRAN/RAKEN investigated as a potential common supplier; model-specific attribution is not established.
- Hardware identification enquiries made; exact chip markings and ISA are still pending confirmation.

See the [full research log, source register and limitations](docs/research-log-2026-12-15.md). Results are transcribed from the operator's lab output, rather than independently rerun here. A matching transfer hash is not proof of vendor authenticity, and entropy is not proof of encryption.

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

## Documentation

- [15 December research log — MAG274QRF binary, EDID, Ghidra and hardware research](docs/research-log-2026-12-15.md)
- [Machine-readable lab observations (JSON)](evidence/mag274qrf-observations-2026-12-15.json) — transcribed measurements, including the complete entropy-window series.
- [14 December initial assessment — MD342CQP](docs/initial-assessment.md)
- [AI review protocol](docs/ai-review.md) — proposed workflow for reviewing sanitised metadata, not a completed AI analysis of the device.
- [Vendor enquiry template](docs/vendor-enquiry.md)
- [Original starter ZIP](MSI-Firmware-Audit-Portfolio.zip) — preserved as prepared before FW 019 was recorded. The current Markdown documentation reflects the later findings.

## Next steps

Obtain model- and revision-specific documentation or clearly readable chip markings to validate the scaler identity and instruction set before interpreting code. Keep raw firmware, serial numbers and private correspondence out of the repository. No flashing, key recovery or DRM circumvention is in scope.
