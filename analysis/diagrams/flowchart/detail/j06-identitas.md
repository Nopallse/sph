```mermaid
---
title: "Menyiapkan data pasien untuk janji asuransi"
---
flowchart TB
    S020(["Janji asuransi berhasil dibuat"]):::hasil
    S020 -.->|"Lengkapi Dokumen Sekarang"| S021{"Konfirmasi kehadiran"}
    S021 --- Batal["Batalkan Janji Temu"]
    S021 -.->|"Ya, Saya Akan Hadir · urutan belum pasti"| S022["Lengkapi Data Pasien"]
    S022 -.-> S023["Isi identitas pasien<br/>dan penanggung jawab"]
    S023 -.->|"Alamat"| S024["Cari alamat atau isi manual"]
    S023 --- Simpan["Simpan<br/>Hasil belum terlihat"]:::batas
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
    classDef hasil fill:#e4f5eb,stroke:#357456,color:#123d29,stroke-width:1.7px
    classDef batas fill:#fff4db,stroke:#927029,color:#4f390a,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
J06. Tujuan pengalihan otomatis pada 020 dan hubungan langsung 021–022 memerlukan validasi. Pada 023 status Akan Hadir terlihat. Not observed in supplied references untuk hasil simpan.
EKA-SCR-020 · Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg
EKA-SCR-021 · Screenshot_2026-12-08-14-54-07-788_com.ekahospital.patientportal.jpg
EKA-SCR-022 · Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg
EKA-SCR-023 · Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg
EKA-SCR-024 · Screenshot_2026-12-08-14-57-28-912_com.ekahospital.patientportal.jpg
-->
