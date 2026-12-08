```mermaid
---
title: "Memilih atau menambahkan pasien"
---
flowchart TB
    S008(["Tab Janji Temu"]) -.->|"Buka pemilih pasien"| S009{"Pilih Pasien"}
    S009 --- Aktif["Profil aktif<br/>bertanda Dipilih"]
    S009 -.->|"Tambah pasien"| S010["Isi identitas dan persetujuan"]
    S010 --- Lanjut["Selanjutnya<br/>Hasil penambahan belum terlihat"]:::batas
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
    classDef batas fill:#fff4db,stroke:#927029,color:#4f390a,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
J03. Profil aktif, aksi tambah dan form kosong terlihat. Not observed in supplied references untuk hasil simpan atau perpindahan ke profil kedua.
EKA-SCR-008 · Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg
EKA-SCR-009 · Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg
EKA-SCR-010 · Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg
-->
