```mermaid
---
title: "Masuk dan menghubungkan profil pasien"
---
flowchart TB
    S001(["Beranda"]) -.->|"Login Sekarang"| S002["Masuk/Daftar<br/>Email, nomor handphone, atau Google"]
    S002 -.->|"Langkah verifikasi belum terlihat"| S003["Hubungkan Profil Pasien Anda<br/>Isi identitas dan persetujuan"]
    S003 --- Lanjut["Selanjutnya<br/>Hasil pengaitan belum terlihat"]:::batas
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
    classDef batas fill:#fff4db,stroke:#927029,color:#4f390a,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
J01. Metode yang dipakai pada contoh dan hasil login: Not observed in supplied references.
EKA-SCR-001 · Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg
EKA-SCR-002 · Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg
EKA-SCR-003 · Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg
-->
