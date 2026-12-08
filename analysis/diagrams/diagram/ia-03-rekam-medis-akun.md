```mermaid
---
title: "Menu Rekam Medis dan Akun"
---
flowchart LR
    RM(["Rekam Medis"])
    RM --- K["Riwayat Kunjungan"]
    RM --- H["Hasil Laboratorium<br/>Hasil Radiologi"]
    RM --- O["Obat Anda"]
    A(["Akun Saya"])
    A --- Langganan["Langganan Access+"]
    A --- Menu["Daftar Pasien · Transaksi<br/>Pengingat Obat"]
    A --- MCU["Medical Check Up<br/>Riwayat Rekomendasi"]
    A --- Aman["Metode Login · Biometrik<br/>Ajukan Penghapusan Akun"]
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
IA-03. Pada 030, Riwayat Kunjungan memiliki keadaan kosong. Isi layar anak Akun: Not observed in supplied references.
EKA-SCR-029 · Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg
EKA-SCR-030 · Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg
EKA-SCR-031 · Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg
-->
