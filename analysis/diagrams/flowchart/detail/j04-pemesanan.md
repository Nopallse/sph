```mermaid
---
title: "Memilih jadwal dan mengonfirmasi janji"
---
flowchart TB
    Kartu(["Buat Janji pada kartu dokter"])
    Kartu -.-> S013["Langkah 1 · Pilih lokasi, tanggal, dan jam"]
    S013 -->|"Lanjutkan"| S014["Langkah 2 · Periksa pasien dan gejala"]
    S014 --- Bayar["Pilihan pembayaran<br/>Bayar Mandiri atau Asuransi Non-BPJS"]
    S014 -.->|"Buat Janji Temu"| S015{"Konfirmasi janji?"}
    S015 --> Lagi["Periksa Lagi"]
    S015 --> Konfirmasi["Konfirmasi Janji Temu<br/>Hasil belum terlihat"]:::batas
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
    classDef batas fill:#fff4db,stroke:#927029,color:#4f390a,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
J04. OBSERVED · High: 014 menampilkan Asuransi tercentang. Pemberi referensi mengonfirmasi bahwa 013–014 dan 016 berasal dari percobaan berbeda. Layar setelah 015: Not observed in supplied references.
EKA-SCR-006 · Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg
EKA-SCR-007 · Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg
EKA-SCR-011 · Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg
EKA-SCR-013 · Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg
EKA-SCR-014 · Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg
EKA-SCR-015 · Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg
-->
