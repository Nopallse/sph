```mermaid
---
title: "Mengunggah dokumen asuransi"
---
flowchart TB
    S026(["Form Verifikasi Asuransi"])
    S026 -.->|"Lihat"| S025["Periksa rincian janji"]
    S026 --- Berkas["Unggah kartu asuransi depan dan identitas<br/>Dokumen pendukung opsional"]
    Berkas -.->|"Satu unggahan"| S027["Pesan di layar<br/>Dokumen Berhasil Diunggah"]:::hasil
    S026 -.->|"Pemicu belum terlihat"| S028["Baca pernyataan selisih biaya"]
    S028 --- Setuju["Persetujuan belum dicentang<br/>Hasil verifikasi belum terlihat"]:::batas
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
    classDef hasil fill:#e4f5eb,stroke:#357456,color:#123d29,stroke-width:1.7px
    classDef batas fill:#fff4db,stroke:#927029,color:#4f390a,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
J07. 026 menawarkan berkas pendukung opsional. 027 memperlihatkan pemilih berkas pendukung dan pesan unggah berhasil, tetapi jenis berkas yang selesai diunggah tidak diketahui. Not observed in supplied references untuk penerimaan penjamin.
EKA-SCR-025 · Screenshot_2026-12-08-14-58-21-629_com.ekahospital.patientportal.jpg
EKA-SCR-026 · Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg
EKA-SCR-027 · Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg
EKA-SCR-028 · Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg
-->
