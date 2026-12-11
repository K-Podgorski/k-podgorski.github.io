---
layout: page
title: "HomeLab Training #01 — Reverse Engineering with Ghidra"
permalink: /homelab/ghidra-lab01/
---
---
layout: post
title: "HomeLab Training #01 — Reverse Engineering and Binary Patching with Ghidra"
description: "Analysing a Linux ELF binary, bypassing a hardcoded password check, and exploring file integrity monitoring with SHA-256."
date: 2026-12-11
categories: [HomeLab, Reverse Engineering]
tags: [Ghidra, Linux, ELF, Assembly, SHA256, Digital Forensics, Cybersecurity]
---

# HomeLab Training #01 — Reverse Engineering and Binary Patching with Ghidra

**Environment:** Proxmox VE 9.2.27 · Debian 13 · Ghidra 12.2 · GCC 14.2 · x86-64

**Focus:** Reverse Engineering, Binary Analysis, Authentication Bypass, File Integrity Monitoring

## 1. Objective

The objective of this lab was to understand how a compiled Linux executable processes authentication logic, how that logic appears at assembly level, and how a small binary modification can change application behaviour.

The exercise also explored how SHA-256 can be used to identify changes in executable files, linking reverse engineering with digital forensics and incident response.

All activities were performed against a deliberately vulnerable program created specifically for this lab.

## 2. HomeLab Architecture

The environment runs on a repurposed Intel MacBook Pro using Proxmox VE as the hypervisor.

| Virtual Machine | Operating System | Purpose |
|---|---|---|
| VM 100 | Kali Linux | Penetration testing |
| VM 101 | Ubuntu Server | Server and networking exercises |
| VM 102 | Debian 13 XFCE | Reverse engineering and binary analysis |

The reverse engineering VM operates on a dedicated Proxmox bridge, `vmbr2`, without direct connectivity to the home network or internet.

Ghidra, Java and GCC were installed using offline installation media. A Proxmox snapshot was created before beginning the exercises.

This design provides a controlled environment for analysing software without requiring external network access.

## 3. Creating the Test Binary

I developed a small C program that reads a password and compares it against a hardcoded value.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char password[64];

    printf("Enter password: ");

    if (scanf("%63s", password) != 1) {
        return 1;
    }

    if (strcmp(password, "CyberLab2026") == 0) {
        printf("Access granted!\n");
    } else {
        printf("Access denied!\n");
    }

    return 0;
}
```

The program was compiled using GCC:

```bash
gcc -O0 -g0 -o password_checker password_checker.c
```

The `-O0` flag disables compiler optimisations, making the resulting assembly easier to examine. The `-g0` option disables generation of debugging information.

The resulting ELF executable was imported into Ghidra for static analysis.

## 4. Static Analysis with Ghidra

Ghidra successfully identified the executable format, architecture and functions.

After automatic analysis, I located the `main()` function and examined the decompiled logic.

```c
iVar1 = strcmp(local_48, "CyberLab2026");

if (iVar1 == 0) {
    puts("Access granted!");
}
else {
    puts("Access denied!");
}
```

The analysis revealed two security weaknesses:

- The expected password was embedded in plaintext within the executable.
- Authentication was enforced through local client-side control flow that could be modified.

The plaintext password was recoverable without executing the program.

This demonstrated why hardcoded secrets should not be considered confidential simply because the source code is unavailable.

## 5. Understanding the Assembly

The key authentication logic appeared as the following x86-64 instructions:

```asm
CALL strcmp
TEST EAX,EAX
JNZ LAB_001011d7
```

The `strcmp()` function returns zero when the strings match.

The `TEST EAX,EAX` instruction updates the processor flags according to the comparison result.

The `JNZ` instruction transfers execution to the rejection branch when the Zero Flag is not set.

The relevant instruction was located at virtual address `0x001011C4`:

```asm
75 11    JNZ LAB_001011d7
```

The instruction occupied two bytes.

## 6. Binary Patching — Modifying Control Flow

To demonstrate an authentication bypass, I modified the conditional jump in the compiled binary.

The original bytes:

```text
75 11
```

Were replaced with:

```text
90 90
```

The hexadecimal value `90` represents the x86 `NOP` instruction.

After patching, the assembly became:

```asm
CALL strcmp
TEST EAX,EAX
NOP
NOP
LEA RAX,[s_Access_granted!]
```

The password comparison still executes, but the conditional branch that previously directed execution to `Access denied!` no longer exists.

As long as input is successfully read, execution continues into the success branch regardless of the comparison result.

The modified executable was exported from Ghidra as a separate ELF file, preserving the original.

The patched program was tested using an incorrect password and successfully displayed:

```text
Enter password: test123
Access granted!
```

This confirmed that the modification changed the executable's actual behaviour rather than merely changing Ghidra's representation of its code.

## 7. File Integrity Verification with SHA-256

The next stage examined how binary modification affects file integrity.

Both executables were compared using:

```bash
sha256sum password_checker password_checker_patched
```

The expected result is two different SHA-256 digests, even though the intended code change affects only two bytes.

To inspect byte-level differences:

```bash
cmp -l password_checker password_checker_patched
```

This comparison helps establish which bytes differ between the original executable and the modified version.

**Note:** The exact SHA-256 digests and final byte-difference output are not included here because they have not been recorded in this report.

SHA-256 is a cryptographic hash function designed so that even a small modification to input data produces a substantially different digest.

However, the hash alone does not establish whether a file is malicious or who modified it. Reliable integrity verification requires a trusted reference hash, digital signature or appropriately secured monitoring baseline.

## 8. Defensive Security Implications

This lab illustrates several important defensive concepts.

**Hardcoded credentials:** Secrets embedded in an executable may be recovered through static analysis, particularly when stored as plaintext.

**Client-side trust:** Locally enforced authentication can be modified by someone who controls the executable and its execution environment. Sensitive authorisation decisions should be enforced by trusted components.

**File Integrity Monitoring (FIM):** Monitoring changes to executable files can help identify unauthorised modifications, including tampering with program control flow.

**Incident Response:** Hash comparison and binary analysis can assist analysts in identifying potentially modified software and determining how its behaviour has changed.

**Defence in Depth:** Application security should not depend on a single conditional branch, hardcoded password or isolated protective mechanism.

## 9. Lessons Learned

This exercise provided hands-on experience with:

- Configuring an isolated Linux reverse engineering environment in Proxmox.
- Installing development and analysis tools offline.
- Compiling and examining an ELF executable.
- Navigating Ghidra's Listing, Symbol Tree, Decompiler and Byte Viewer.
- Interpreting x86-64 instructions and conditional jumps.
- Modifying machine-code bytes to alter control flow.
- Validating patched executable behaviour.
- Using SHA-256 and byte-level comparison to support integrity analysis.

## 10. Conclusion

The most significant finding was how little modification was required to fundamentally change an application's behaviour.

Replacing a two-byte conditional jump with two `NOP` instructions was sufficient to bypass the local password check in this deliberately vulnerable program.

From an offensive security perspective, this demonstrates the importance of understanding executable control flow. From a defensive perspective, it highlights the risks of client-side trust, hardcoded credentials and insufficient integrity controls.

**Next lab:** File Integrity Monitoring, executable tampering detection and investigation of modified Linux binaries from a SOC analyst's perspective.

---

*CyberLab — Practical cybersecurity training covering reverse engineering, digital forensics, detection engineering and incident response.*
