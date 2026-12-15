# Firmware security research log — 15 December 2026

## Scope and status

This is a defensive, read-only firmware-analysis portfolio exercise. The original target is the owner's MSI Modern MD342CQP (reported FW 019), whose model-specific firmware remains unavailable to this project. The MSI Optix MAG274QRF V015 update is a separate research sample; results must not be extrapolated to MD342CQP, MAG274QRF-QD, other revisions or Gigabyte hardware. No device has been flashed, modified or exploited. No credential extraction or DRM circumvention is in scope.

**Result:** initial static binary and EDID triage completed; processor/scaler identity remains unresolved. No independent vulnerability or firmware authenticity finding has been established.

The measurements below were transcribed from the operator's RE-Lab terminal output and Ghidra screenshots, not independently rerun during documentation. Public research links are recorded with confidence limitations.

## 1. Isolated analysis environment and evidence handling

- Proxmox-hosted Debian 13 RE-Lab, deliberately without Internet access.
- Python 3.13.5 and Git 2.47.3 available; Git installed using the Debian installation media. A direct GitHub clone failed because the lab could not resolve the host; no networking was enabled to work around isolation.
- Project starter ZIP transferred using read-only ISO media, SHA-256 consistency verified, then extracted locally.
- Six existing Python unit tests passed (digest/size, empty input, invalid expected digest, mismatch, uniform entropy and ZIP metadata without extraction); operator's recorded run: 0.005 s.
- The research sample was obtained on the online Mac and packaged into a local ZIP after the download was expanded. Its archive hash matched before and after transfer via the ISO. That hash identifies the **locally recreated archive**, not an original MSI-published hash or digital signature.

## 2. Artifact identification and static triage

| Measurement | Locally repackaged ZIP | Firmware binary |
|---|---:|---:|
| File | mag274qrf-fw-original.zip | MSI_MAG274QRF_V015_20220322_C385.bin |
| Size | 689,302 bytes | 2,097,152 bytes (2 MiB) |
| Shannon entropy | 7.9974 bits/byte | 5.2233 bits/byte |
| Format hint | ZIP | Unknown / raw data |

SHA-256 of local ZIP:
`065f9adbcdc3cc1fc835206f503d0ba1d400996dfd4fe46a71005b2acba39713`

SHA-256 of extracted firmware:
`204dab8e0d19331770f766b1eeaa15ef6ae9677043c38598501bd5afdde4dba3`

The filename indicates V015 and date 2022-03-22; these are filename metadata, not an independently validated release date or endorsement of authenticity. The archive has six listed entries: a 2 MiB main binary (687,432 compressed bytes), one EDID directory and four 256-byte EDID binaries. The standard `file` utility classified the main binary as data; `readelf` rejected it as not ELF. Neither result identifies a processor. The locally generated archive report and byte frequency/padding output remain in the offline lab.

### Byte distribution and entropy

| Observation | Count | Share |
|---|---:|---:|
| Bytes equal to 0x00 | 81,492 | 3.89% |
| Bytes equal to 0xFF | 789,186 | 37.63% |
| 4 KiB blocks entirely 0xFF | 163 / 512 | 31.84% |
| 4 KiB blocks entirely 0x00 | 0 / 512 | 0% |
| Other 4 KiB blocks | 349 / 512 | 68.16% |

Sixteen consecutive 128 KiB windows were inspected. Window entropy ranged from 3.4228 to 6.8242 bits/byte. The non-uniform distribution and many all-FF blocks are consistent with padding or erased flash regions, but do not establish memory layout, compression, encryption, protected storage, or executable sections. ZIP entropy is affected by compression. The global and window entropy measurements are descriptive, not security tests.

## 3. EDID validation and comparison

EDID (Extended Display Identification Data) describes advertised display properties to the host.

| File | Length | EDID version | Product ID | Extensions declared / actual | 128-byte checksums |
|---|---:|---|---|---|---|
| DP.bin | 256 B | 1.4 | 0x3CA8 | 1 / 1 | 2/2 valid |
| HDMI0.bin | 256 B | 1.3 | 0x3CA8 | 1 / 1 | 2/2 valid |
| HDMI1.bin | 256 B | 1.3 | 0x3CA8 | 1 / 1 | 2/2 valid |
| TYPEC.bin | 256 B | 1.4 | 0x3CA8 | 1 / 1 | 2/2 valid |

Byte-by-byte comparisons: DP vs TYPEC, 0 differences; HDMI0 vs HDMI1, 2 differences; DP vs HDMI0, 118 differences. Eight out of eight 128-byte checksums passed (sum modulo 256 equals zero). This supports internal EDID consistency only; it does not authenticate the firmware, verify HDCP security or identify the scaler.

## 4. Ghidra import and architecture gate

Ghidra 12.2 and OpenJDK 25.0.5 were already present in the lab, outside the initial command search path. The binary was imported as Raw Binary using a DATA-only placeholder language (DATA:LE:64:default, pointer64). Ghidra mapped the entire 2 MiB file as one zero-based block, 0x00000000–0x001FFFFF. Its default permission flags describe the import, not the hardware memory protection.

The import summary showed zero instructions and zero functions. The DATA setting does **not** establish a 64-bit processor, little-endian hardware, a load address, or executable mappings. No validated CPU architecture, disassembly or decompilation result is claimed.

## 5. Hardware research: MSI board family

A shared PCB design is a useful supply-chain lead, not proof that different units use the same populated components or interchangeable firmware.

| Model | Board evidence | Confidence and limits |
|---|---|---|
| MAG274QRF | 0171-2272-7471; repair report names M270DAN08.2 LCD | Medium-high for reported board; duplicate reports from the same author are not independent corroboration. |
| MAG274QRF-QD | 0171-2272-7471 reported; 0171-2272-7641 appears in a parts listing | Medium; possible board variant, not confirmed across revisions. |
| G273QF | Photograph shows G273QF label, MAG274QRF M/B silkscreen and 0171-2272-7471 | High for photographed board; catalog number 3527-1392-0150 is an assembly part number, not a scaler. |
| G273QPF | Photograph shows 0171-2272-7471 | High for visible silkscreen; medium-high attribution to model (listing has a model typo in one field). |

Public photographs and user-provided frames from a repair video show a substantial heatsink over the likely main processing IC. Its actual markings cannot be read. A reported 25Q16-family marking identifies serial flash, not the processor. Manuals describe model family 3CA8 without identifying the scaler. Exact scaler manufacturer/model and CPU instruction set remain unconfirmed across the four MSI models.

Sources:
- [MAG274QRF repair report — Elektroda](https://www.elektroda.pl/rtvforum/topic4064612.html); [same author's repair entry — Remont-AUD](https://remont-aud.net/dump/mnt/msi_mag274qrf_shassi_main_board_0171_2272_7471/152-1-0-144131).
- [MAG274QRF-QD repair discussion](https://www.chinafix.com/thread-1398663-1-1.html); [potential QD variant listing](https://anakartpazari.com/msi-mag274qrf-qd-3ca8-wqhd-27-inc-monitor-anakarti).
- [G273QF board photograph](https://i.ebayimg.com/images/g/vzYAAeSwH-1pfrbs/s-l1600.jpg); [G273QF parts catalog](https://www.tvparts.co.uk/main-pcb-lcd/msi-main-pcb-lcd/3527-1392-0150-main-pcb-for-msi-optix-g273qf).
- [G273QPF board photograph](https://i.ebayimg.com/images/g/LCgAAOSwnrRjBO~6/s-l1600.jpg); [related listing](https://www.ebay.com/itm/155132185821).
- MSI manuals: [MAG274QRF / MAG274QRF-QD](https://download.msi.com/archive/mnu_exe/monitor/Optix_MAG274QRF_MAG274QRF-QDv1.0_English.pdf), [G273QF / G273QPF](https://download-2.msi.com/archive/mnu_exe/monitor/Optix_G273QF_G273QPFv1.0_English.pdf).
- [Repair video](https://www.youtube.com/watch?v=36NjkC2_3Us); only supplied frames were examined here, not a complete verified viewing.

## 6. Comparative research: Gigabyte M27Q

Two board design numbers are reported in parts/repair sources:
- 0171-2272-7442; parts catalog assembly 3527-1342-0150. Repair documentation reports 25Q16CSIG serial flash (2 MiB).
- 0171-2272-7802; repair documentation reports GD25Q32 serial flash (4 MiB) and M270KCJ-Q7B panel.

The processor is reported to be under a heatsink. These board identifiers and different reported flash capacities are not sufficient to assign exact hardware revisions, scaler models, architectures or firmware compatibility. Gigabyte publishes revision-specific support; no Gigabyte firmware was acquired or analysed during today's lab work.

Sources:
- [M27Q parts catalog](https://moretvparts.com/products/t3458_m)
- [7442 repair entry](https://remont-aud.net/dump/mnt/gigabyte_m27q_shassi_main_board_0171_2272_7442/152-1-0-152088)
- [7802 repair entry](https://remont-aud.net/dump/mnt/gigabyte_m27q_shassi_main_board_0171_2272_7802/152-1-0-156340)
- [Gigabyte M27Q rev. 1.0 support](https://www.gigabyte.com/Monitor/M27Q-rev-10/support); [AORUS firmware listing](https://www.aorus.com/monitors/M27Q-rev-10/support/firmware), which lists F07 and F08 updates.

## 7. AmTRAN / Suzhou RAKEN supply-chain hypothesis

The original [Binary Ninja research, 10 December 2026](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html), reports HDCP receiver-credential exposure across multiple monitor brands and reports a shared receiver identity involving MAG274QRF and M27Q. This is third-party research, not a finding independently reproduced in this project. Shared receiver identity is not proof of identical hardware, common OEM, or affected status for the exact V015 sample or the owner's MD342CQP.

Potential OEM/ODM lead: AmTRAN and its Suzhou RAKEN operation. The following sources support investigating this relationship at the supplier/business level:
- [AmTRAN 2020 annual report](https://www.amtran.com.tw/uploads_file/84c4a2fb1c37ab5e1858b4fc3e9e9865_2020_Annual_Report_EN.pdf), p. 142: subsidiary involvement in LCD design/manufacturing.
- [MSI 2024 supplier list](https://storage-asset.msi.com/global/pdf/tco/Supplier-list-2024.pdf): RAKEN listed for final assembly.
- [Gigabyte 2024 annual report](https://www.gigabyte.com/FileUpload/Global/SiteMap/83/images/AnnualReportEng-2024.pdf), p. 106: AmTRAN listed as a supplier.
- [2020 multi-model conformity declaration](https://items-certificates.s1.citilink.ru/CSR067747_TS_030537748_1680675607.pdf), pp. 3–4: RAKEN among factories and M27Q among models; no one-to-one model/factory mapping established.
- [Omdia monitor/OEM market tracker overview](https://omdia.tech.informa.com/-/media/tech/omdia/brochures/large-area-display/omdia-product-overview---monitor-display-and-oem-market-tracker.pdf), p. 6: industry-level MSI/AmTRAN relationship.
- [AmTRAN-associated display processing patent](https://patents.google.com/patent/US20210303128A1/en): general technical context, not a board-specific bill of materials or CPU specification. Later [ESG report](https://esg.amtran.com.tw/upload/download/6a9a3c3d2066e.pdf#page=74) technology plans cannot establish the architecture of earlier boards.

**Confidence:** supplier relationships are documented at corporate level; exact OEM attribution, board population, firmware lineage, scaler part number, and processor ISA remain unverified. No architecture should be assigned on this basis alone.

## 8. Open questions and next steps

- MSI support contacted regarding the owner's MD342CQP FW 019 and model-specific firmware availability.
- Two replacement-board sellers and AmTRAN contacted for hardware markings and architecture documentation. No definitive hardware identification has been received as of this log. Private correspondence is kept out of the public repository.
- Seek a clear chip-marking photograph or vendor-provided bill of materials/datasheet tied to each exact board revision; distinguish scaler, flash and any separate controller.
- When architecture and relevant mapping are credibly established, update the Ghidra interpretation in a separate analysis copy and document confidence, limitations and reproducible benign static analysis steps.
- Keep raw vendor images, sensitive material, private messages and identifying screenshots outside this repository. Do not flash hardware or claim vulnerability confirmation from metadata alone.

**Portfolio outcome:** demonstrable offline evidence handling, integrity checking, Python tests, binary/EDID triage, careful use of Ghidra and supplier research with explicit uncertainty. The work remains in progress.
