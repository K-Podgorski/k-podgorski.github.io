---
layout: page
title: "HomeLab Training #01 — Reverse Engineering and Binary Patching with Ghidra"
permalink: /homelab/ghidra-lab01/
---

# HomeLab Training #01 — Reverse Engineering and Binary Patching with Ghidra

**Date:** 11 December 2026  
**Environment:** Proxmox VE 9.2.27 · Debian 13 XFCE · Ghidra 12.2 · GCC 14.2 · x86-64  
**Focus:** Static analysis · ELF · Assembly · Binary patching · File integrity

## Objective

To understand how a compiled Linux executable implements a password check, recover its control flow using Ghidra, and demonstrate how a two-byte patch changes its behaviour. The test target was a small program written specifically for this lab; no third-party software was modified.

## Lab architecture

The home lab runs on a repurposed Intel MacBook Pro with Proxmox VE. VM 102 (Debian 13, XFCE) is dedicated to reverse engineering and is attached to the isolated `vmbr2` virtual bridge. Other VMs include Kali Linux (VM 100) and Ubuntu Server (VM 101). Ghidra and GCC were installed using offline media; a VM snapshot was taken before experimentation.

## Building a vulnerable demonstration program

The lab target uses a hardcoded password and `strcmp` to make a local authentication decision:

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char password[64];
    printf("Enter password: ");
    if (scanf("%63s", password) != 1) return 1;

    if (strcmp(password, "CyberLab2026") == 0)
        puts("Access granted!");
    else
        puts("Access denied!");
    return 0;
}
```

The ELF executable was compiled with:

```bash
gcc -O0 -g0 -o password_checker password_checker.c
```

`-O0` disables optimisations to simplify the first assembly investigation; `-g0` omits debugging information.

## Static analysis in Ghidra

After importing the ELF file and running automatic analysis, the `main` function revealed the original password in the decompiled call to `strcmp`. The relevant x86-64 sequence was:

```asm
001011bd  CALL strcmp
001011c2  TEST EAX,EAX
001011c4  JNZ LAB_001011d7
001011c6  LEA RAX,[s_Access_granted!]
```

`strcmp` returns zero for matching strings. `TEST EAX,EAX` updates the Zero Flag; `JNZ` jumps to the denial branch when the comparison is non-zero.

## Binary patching

In Ghidra's Byte Viewer, I replaced the two-byte conditional branch at `0x001011c4`:

```text
Before: 75 11    ; JNZ
After:  90 90    ; NOP, NOP
```

After redisassembly, the Listing displayed two `NOP` instructions. The comparison still runs, but no conditional jump redirects execution to the denial branch. The patched ELF was exported separately and tested with a deliberately incorrect password; it displayed `Access granted!`.

This is a demonstration of *local authentication bypass* caused by trusting an executable's modifiable client-side control flow. It is not a bypass of a remote server's independent authorisation decision.

## Integrity verification: SHA-256

I then moved to a file-integrity comparison workflow:

```bash
sha256sum password_checker password_checker_patched
cmp -l password_checker password_checker_patched
```

The SHA-256 command generates a digest for each executable; `cmp -l` identifies differing byte positions (and reports byte values in octal). A trustworthy baseline hash can help a defender detect subsequent modification. A hash alone does not prove that a file is safe or identify who changed it.

**Evidence note:** The exact terminal output for the SHA-256 and `cmp` comparison has not yet been attached to this write-up. No digest values or byte-difference counts are claimed here.

## Key takeaways

- **Secrets in binaries are not secret.** Plaintext strings can be recovered through static analysis.
- **Client-side checks are modifiable.** An attacker who controls an executable may patch its local decision logic.
- **Assembly matters.** Understanding registers, flags and conditional branches explains the change in behaviour.
- **Integrity monitoring needs a trusted baseline.** SHA-256 can detect changes when compared against an independently trusted reference.
- **Isolation supports repeatable experiments.** A dedicated VM, offline tooling and snapshots reduce risk during analysis.

## Next steps

Add screenshots of the original `JNZ` instruction and patched `NOP NOP` sequence; capture actual SHA-256 digests and byte-level comparison output; then expand the exercise into a File Integrity Monitoring / Incident Response scenario.

*Educational exercise conducted entirely on a self-authored test program in an isolated home lab.*
