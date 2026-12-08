```mermaid
---
title: "Alur pasien EKA Hospital · tanpa screenshot"
config:
  theme: base
  themeVariables:
    fontFamily: "Segoe UI, Arial, sans-serif"
    fontSize: "16px"
    primaryTextColor: "#193446"
    lineColor: "#476679"
    edgeLabelBackground: "#ffffff"
    clusterBkg: "#f5f8fa"
    clusterBorder: "#8196a3"
  flowchart:
    htmlLabels: false
    useMaxWidth: false
    wrappingWidth: 186
    nodeSpacing: 24
    rankSpacing: 40
    curve: linear
    subGraphTitleMargin:
      top: 8
      bottom: 14
---
flowchart TB
    accTitle: Perjalanan pasien dari Beranda, login, pengisian data, dan pemesanan janji
    accDescr: Setiap kotak bernomor mewakili satu layar EKA. Panah putus-putus menunjukkan perpindahan yang diperkirakan. Garis tanpa panah menunjukkan kaitan atau contoh lain. Layar 013 dan 014 berasal dari percobaan berbeda dari hasil 016.
    subgraph Akses["Mulai di Beranda · panah putus-putus = perpindahan yang diperkirakan"]
        direction LR
        S001["001 · Beranda"]
        S002["002 · Masuk / Daftar"]
        S003["003 · Isi data profil pasien"]
        S001 -. "Login Sekarang" .-> S002
        S002 -. "Verifikasi belum terekam" .-> S003
    end

    subgraph Cari["Cari dokter dari Beranda"]
        direction TB
        S004["004 · Saran nama dokter"]
        S005["005 · Saran spesialisasi"]
        S006["006 · Dokter dan jadwal"]
        S007["007 · Hasil pencarian drg"]
        S011["011 · Hasil drg dengan foto"]
        S012["012 · Hubungi Call Center"]
        Kueri(["Pencarian dokter"])
        Kueri -. "Nama dokter" .-> S004
        Kueri -. "Spesialisasi" .-> S005
        S005 -. "Kulit dan Kelamin" .-> S006
        Kueri -. "Kata kunci drg" .-> S007
        S007 -.-|"Contoh lain · kueri sama"| S011
        Kueri -.-|"Contoh rekomendasi di BSD"| S012
    end

    subgraph Pasien["Tab Janji Temu · memilih pasien"]
        direction LR
        S008["008 · Daftar konsultasi kosong"]
        S009["009 · Pilih pasien"]
        S010["010 · Isi data pasien baru"]
        S008 -. "Pilih pasien" .-> S009
        S009 -. "Tambah pasien" .-> S010
    end

    subgraph Menu["Tab Rekam Medis dan tab Akun"]
        direction TB
        S029["029 · Rekam Medis"]
        S030["030 · Riwayat kunjungan kosong"]
        S031["031 · Akun Saya"]
        Tab(["Pilih tab"])
        Tab --- S029
        Tab --- S031
        S029 -. "Riwayat Kunjungan" .-> S030
    end

    subgraph Pesan["Buat janji konsultasi · Bekasi"]
        direction LR
        S013["013 · Pilih jadwal kunjungan"]
        S014["014 · Tinjau pasien dan cara bayar"]
        S015["015 · Konfirmasi janji temu"]
        S013 -->|"Lanjutkan · langkah 2 dari 2"| S014
        S014 -. "Buat Janji Temu" .-> S015
    end

    subgraph Pribadi["Bayar mandiri · janji berhasil di Bekasi"]
        direction LR
        S016["016 · Janji berhasil dijadwalkan"]
        S017["017 · Janji akan datang"]
        S019["019 · Detail konsultasi"]
        S018["018 · Konfirmasi kehadiran"]
        S016 -. "Lihat Janji Temu" .-> S017
        S017 -. "Buka kartu janji" .-> S019
        S017 -. "Buka Hai Mobile" .-> S018
        S019 -. "Buka Hai Mobile" .-> S018
    end

    subgraph Batal["Status hadir dan pilihan pembatalan"]
        direction LR
        S032["032 · Akan hadir · Check-in"]
        S033["033 · Periksa pembatalan"]
        S034["034 · Janji dibatalkan"]
        S032 -. "Batalkan Janji Temu" .-> S033
        S033 -. "Batalkan" .-> S034
    end

    subgraph Asuransi["Asuransi · janji berhasil di Permata Hijau"]
        direction LR
        S020["020 · Janji asuransi berhasil"]
        S021["021 · Konfirmasi kehadiran"]
        S020 -. "Tujuan pengalihan belum terekam" .-> S021
    end

    subgraph Data["Lengkapi data sebelum kunjungan"]
        direction LR
        S022["022 · Pengantar data pasien"]
        S023["023 · Isi identitas dan penanggung jawab"]
        S024["024 · Cari atau isi alamat"]
        S022 -. "Lengkapi Data" .-> S023
        S023 -. "Masukkan alamat" .-> S024
    end

    subgraph Berkas["Siapkan berkas asuransi"]
        direction TB
        S026["026 · Form verifikasi asuransi"]
        S025["025 · Rincian janji asuransi"]
        S027["027 · Unggahan berhasil · berkas pendukung"]
        S028["028 · Pernyataan biaya · belum disetujui"]
        S026 -. "Lihat informasi janji" .-> S025
        S026 -. "Dokumen pendukung" .-> S027
        S026 -.-|"Pemicu pernyataan belum terlihat"| S028
    end

    Akses -. "Dari navigasi bawah · Janji Temu" .-> Pasien
    Akses -. "Dari Beranda · cari dokter" .-> Cari
    Akses -. "Dari navigasi bawah · Rekam Medis atau Akun" .-> Menu
    Cari -. "Buat Janji pada kartu dokter" .-> Pesan
    Pesan -.-|"Hasil pada percobaan lain"| Contoh
    Contoh["Contoh janji yang berhasil<br/>Hasil untuk layar 015 belum terlihat"]:::catatan
    Contoh ---|"Pribadi"| Pribadi
    Contoh ---|"Asuransi"| Asuransi
    Pribadi -. "Ya, Saya Akan Hadir · langkah antara belum terekam" .-> Batal
    Asuransi -. "Jalur ke formulir belum terekam" .-> Data
    Data -.-|"Peralihan setelah Simpan belum terlihat"| Berkas

    classDef catatan fill:#fff4d8,stroke:#9b771f,color:#513b0f,stroke-width:1.5px
    style Akses fill:#eff6f8,stroke:#6b8794,color:#193446
    style Pesan fill:#f0f6fb,stroke:#738f9f,color:#193446
    style Pribadi fill:#edf8f2,stroke:#638e7a,color:#193446
    style Batal fill:#edf8f2,stroke:#638e7a,color:#193446
    style Asuransi fill:#fcf5e8,stroke:#9f8961,color:#193446
    style Data fill:#fcf5e8,stroke:#9f8961,color:#193446
    style Berkas fill:#fcf5e8,stroke:#9f8961,color:#193446

```
