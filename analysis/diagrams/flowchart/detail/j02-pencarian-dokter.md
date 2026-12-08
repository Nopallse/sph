```mermaid
---
title: "Pilihan saat mencari dokter"
---
flowchart TB
    Cari(["Cari dokter atau spesialisasi"])
    Cari -.->|"Nama dokter"| S004["Saran nama dokter"]
    Cari -.->|"Spesialisasi"| S005["Saran spesialisasi"]
    S005 -.->|"Kulit dan Kelamin"| S006["Dokter dan jadwal praktik"]
    Cari -.->|"Kata kunci drg"| Gigi["Daftar dokter gigi"]
    subgraph Telepon["Pemesanan lewat telepon"]
        S012["Dokter pada rekomendasi BSD"] --- Tel["Hubungi Call Center"]
    end
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
J02. Dokter pada dialog telepon adalah contoh tersendiri. Hubungan langsung antara kartu hasil dan dialog telepon serta panggilan tersambung: Not observed in supplied references.
EKA-SCR-001 · Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg
EKA-SCR-004 · Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg
EKA-SCR-005 · Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg
EKA-SCR-006 · Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg
EKA-SCR-007 · Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg
EKA-SCR-011 · Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg
EKA-SCR-012 · Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg
-->
