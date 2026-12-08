```mermaid
---
title: "Melihat riwayat kunjungan"
---
flowchart TB
    S029(["Tab Rekam Medis"])
    S029 -.->|"Riwayat Kunjungan"| S030["Belum Ada Kunjungan"]
    S030 --- Pesan["Buat Janji Temu"]
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
J08. 030 hanya membuktikan keadaan kosong untuk profil yang tertangkap. Tujuan Buat Janji Temu dari riwayat: Not observed in supplied references.
EKA-SCR-029 · Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg
EKA-SCR-030 · Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg
-->
