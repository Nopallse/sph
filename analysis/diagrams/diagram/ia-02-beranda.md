```mermaid
---
title: "Layanan di Beranda"
---
flowchart LR
    B(["Beranda"])
    B --- Header["Emergency · Login Sekarang<br/>Banner promosi"]
    B --- J["Buat Janji Temu"]
    J --- Cara["Cari dokter atau spesialisasi<br/>AI Search · Cari berdasarkan filter"]
    B --- V["Video Untuk Anda"]
    B --- K["Paket Kesehatan"]
    K --- P["Tindakan Kesehatan<br/>Medical Check Up"]
    B --- RS["Pusat Unggulan<br/>Rumah Sakit Kami"]
    B --- C["Appointment Center<br/>Telepon · salin nomor"]
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
IA-02. Kotak mengelompokkan layanan pada screenshot Beranda panjang. Garis menunjukkan isi layar.
EKA-SCR-001 · Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg
-->
