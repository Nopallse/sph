```mermaid
---
title: "Mengelola janji bayar mandiri"
---
flowchart TB
    S016(["Janji berhasil dijadwalkan"]):::hasil
    S016 -.->|"Lihat Janji Temu"| S017["Janji akan datang"]
    S017 -.->|"Buka kartu"| S019["Detail konsultasi"]
    S017 -.->|"Buka Hai Mobile"| S018{"Akan hadir?"}
    S019 -.->|"Buka Hai Mobile"| S018
    S018 --- OpsiBatal["Batalkan Janji Temu"]
    S018 -.->|"Ya, Saya Akan Hadir"| S032["Status Akan Hadir<br/>Instruksi antrean Admission"]:::hasil
    S032 -.->|"Batalkan Janji Temu"| S033{"Yakin membatalkan?"}
    S033 --- Kembali["Kembali"]
    S033 -.->|"Batalkan"| S034(["Janji dibatalkan"]):::hasil
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
    classDef hasil fill:#e4f5eb,stroke:#357456,color:#123d29,stroke-width:1.7px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
J05. Hubungan antarlayar 018–032 didukung rincian janji, tetapi langkah perantara belum terlihat. Panel 033 tertangkap di atas layar Check-in. Hasil Kembali dan tujuan sesudah Tutup: Not observed in supplied references.
EKA-SCR-016 · Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg
EKA-SCR-017 · Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg
EKA-SCR-018 · Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg
EKA-SCR-019 · Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg
EKA-SCR-032 · Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg
EKA-SCR-033 · Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg
EKA-SCR-034 · Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg
-->
