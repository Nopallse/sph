```mermaid
---
title: "Membatalkan janji yang sudah terjadwal"
---
sequenceDiagram
    actor P as Pasien
    participant A as Aplikasi EKA
    A->>P: Tampilkan janji yang berstatus Akan Hadir
    P-->>A: Pilih Batalkan Janji Temu
    A->>P: Periksa dokter, lokasi, dan jam
    Note over P,A: Pilihan di layar · Kembali atau Batalkan
    P-->>A: Pilih Batalkan
    A->>P: Janji Temu Anda Telah Dibatalkan
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
SEQ-01 dan J05. OBSERVED · High = pesan aplikasi (panah utuh). INFERRED · Medium = aksi pasien (panah putus-putus). NEEDS VALIDATION · Low = hasil Kembali dan layar sesudah Tutup.
EKA-SCR-032 · Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg
EKA-SCR-033 · Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg
EKA-SCR-034 · Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg
-->
