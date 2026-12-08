```mermaid
---
title: "Alur utama pasien EKA Hospital"
---
flowchart TB
    subgraph Pesan["Memesan janji · panah putus-putus = alur perkiraan"]
        S001(["Beranda · Cari dokter"]) -.-> Daftar["Lihat dokter dan jadwal praktik"]
        Daftar -.->|"Buat Janji"| S013["Pilih lokasi, tanggal, dan jam"]
        S013 -->|"Lanjutkan"| S014["Tinjau pasien dan pilih cara bayar"]
        S014 -.-> S015["Konfirmasi Janji Temu<br/>Hasil percobaan ini belum terlihat"]:::batas
    end
    subgraph Berhasil["Setelah janji berhasil · contoh pemesanan lain"]
        S016(["Janji bayar mandiri berhasil"]):::hasil -.->|"Lihat Janji Temu"| S017["Janji akan datang"]
        S017 -.->|"Konfirmasi kehadiran"| S032["Akan Hadir<br/>Ambil antrean Admission saat tiba"]:::hasil
        S032 -.->|"Jika memilih dan mengonfirmasi pembatalan"| S034(["Janji dibatalkan"]):::hasil
        S020(["Janji asuransi berhasil"]):::hasil --- Dok["Lengkapi Dokumen Sekarang"]
    end
    S015 ~~~ S016
    S015 ~~~ S020
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
    classDef hasil fill:#e4f5eb,stroke:#357456,color:#123d29,stroke-width:1.7px
    classDef batas fill:#fff4db,stroke:#927029,color:#4f390a,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
Awal yang tertangkap adalah Beranda. Panah putus-putus menunjukkan hubungan perkiraan, panah utuh 013–014 mengikuti urutan tertulis, dan garis tanpa panah menandai kontrol yang tampil. Kedua kelompok diurutkan secara visual tanpa panah transaksi. Pemberi referensi mengonfirmasi bahwa 013–014 dan 016 adalah percobaan berbeda. Janji 020 juga berbeda. Hasil setelah 015, verifikasi asuransi dan penyelesaian kunjungan: Not observed in supplied references.
EKA-SCR-001 · Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg
EKA-SCR-006 · Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg
EKA-SCR-007 · Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg
EKA-SCR-011 · Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg
EKA-SCR-013 · Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg
EKA-SCR-014 · Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg
EKA-SCR-015 · Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg
EKA-SCR-016 · Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg
EKA-SCR-017 · Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg
EKA-SCR-018 · Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg
EKA-SCR-020 · Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg
EKA-SCR-032 · Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg
EKA-SCR-033 · Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg
EKA-SCR-034 · Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg
-->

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

```mermaid
---
title: "Melihat riwayat kunjungan"
---
flowchart TB
    S029(["Tab Rekam Medis"])
    S029 -.->|"Riwayat Kunjungan"| S030["Belum Ada Kunjungan"]
    S030 --- Pesan["Buat Janji Temu"]
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
J08. 030 hanya membuktikan keadaan kosong untuk profil yang tertangkap. Tujuan Buat Janji Temu dari riwayat: Not observed in supplied references.
EKA-SCR-029 · Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg
EKA-SCR-030 · Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg
-->

```mermaid
---
title: "Lima tab utama EKA Hospital"
---
flowchart LR
    Menu(["Navigasi bawah"])
    Menu --- B["Beranda"]
    Menu --- J["Janji Temu"]
    Menu --- H["Hana AI"]
    Menu --- R["Rekam Medis"]
    Menu --- A["Akun"]
    J --- K["Konsultasi Dokter"]
    J --- MCU["Medical Check Up"]
    classDef default fill:#f3f7fa,stroke:#496477,color:#142a35,stroke-width:1.4px
```

<!--
Sumber bukti
OBSERVED · High — label, kontrol dan keadaan pada layar.
INFERRED · Medium — perkiraan hubungan antarlayar, digambar dengan panah putus-putus.
NEEDS VALIDATION · Low — langkah atau hasil yang belum terlihat.
IA-01. Garis menyatakan susunan menu yang terlihat. Isi halaman Hana AI dan tab janji Medical Check Up: Not observed in supplied references.
EKA-SCR-001 · Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg
EKA-SCR-008 · Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg
EKA-SCR-017 · Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg
EKA-SCR-029 · Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg
EKA-SCR-031 · Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg
-->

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
