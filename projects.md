---
layout: page
title: Projects
permalink: /projects/
---

## Cybersecurity Projects

### MSI Modern MD342CQP — Firmware Security Review

**Status:** In progress · Awaiting firmware from MSI

Does the reported HDCP key exposure affect my own monitor? The published research does not identify this model, and I have not yet tested the firmware.

While waiting for MSI’s response, I’ve prepared a Python tool that checks file hashes, measures entropy and lists ZIP contents without extracting files. All six tests use synthetic data. The project also documents how I plan to use AI to review the results and verify its conclusions.

**Technologies:** Python, SHA-256, Shannon entropy

[View the code, tests and assessment on GitHub](https://github.com/K-Podgorski/k-podgorski.github.io/tree/msi-firmware-audit/projects/msi-firmware-audit)

---

### Enigma M3 — Cryptography Laboratory

**Status:** Interactive browser edition available · Python backend maintained separately

An educational implementation of the historical Enigma M3, featuring configurable rotors, plugboard, signal tracing, crib analysis and parallel key recovery. All demo calculations run in the browser. The private Python laboratory separately includes automated tests, container hardening, vulnerability scanning and signed image verification.

**Technologies:** Python, JavaScript, Web Workers, Cryptography, Docker, GitHub Actions, Trivy, Cosign

[Launch the interactive Enigma M3 Laboratory]({{ '/enigma/' | relative_url }})

---

### Cybersecurity Home Lab

**Status:** Active Development

A virtualised cybersecurity laboratory designed for practical security experimentation and technical learning.

**Technologies:** Proxmox, Linux, Kali Linux

---

### Reverse Engineering Lab

**Technologies:** Debian 13, Ghidra 12.2, GCC, x86-64 Assembly

**Completed Labs:**

- [Lab 01 — Reverse Engineering, Binary Patching & SHA-256]({{ '/homelab/ghidra-lab01/' | relative_url }})

---

### Security Operations Labs

Practical exercises covering threat detection, network traffic analysis and security investigations.

**Technologies:** Splunk, Wireshark, Elastic, Microsoft Sentinel
