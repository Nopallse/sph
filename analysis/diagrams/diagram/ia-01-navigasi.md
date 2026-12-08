```mermaid
---
title: "Lima tab utama EKA Hospital"
---
flowchart LR
    Menu(["Navigasi bawah"])
    Menu --- B["Beranda"]
    Menu --- J["Janji Temu"]
    Menu --- H["Hana AI"]
    Menu --- R["Rekam Medis"]
    Menu --- A["Akun"]
    J --- K["Konsultasi Dokter"]
    J --- MCU["Medical Check Up"]
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
IA-01. Garis menyatakan susunan menu yang terlihat. Isi halaman Hana AI dan tab janji Medical Check Up: Not observed in supplied references.
EKA-SCR-001 · Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg
EKA-SCR-008 · Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg
EKA-SCR-017 · Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg
EKA-SCR-029 · Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg
EKA-SCR-031 · Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg
-->
