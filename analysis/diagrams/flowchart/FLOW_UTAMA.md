```mermaid
---
title: "Alur pasien EKA Hospital"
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
    nodeSpacing: 32
    rankSpacing: 54
    curve: linear
    subGraphTitleMargin:
      top: 8
      bottom: 14
---
flowchart TB
    accTitle: Perjalanan pasien dari Beranda, login, pengisian data, dan pemesanan janji
    accDescr: Setiap gambar adalah layar asli. Panah putus-putus menunjukkan perpindahan yang diperkirakan. Garis tanpa panah menunjukkan kaitan atau contoh lain. Layar 013 dan 014 berasal dari percobaan berbeda dari hasil 016.
    subgraph Akses["Mulai di Beranda · panah putus-putus = perpindahan yang diperkirakan"]
        direction LR
        S001@{ img: "../../../references/eka/Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg", label: "001 · Beranda", pos: "t", w: 150, h: 690, constraint: "on" }
        S002@{ img: "../../../references/eka/Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg", label: "002 · Masuk / Daftar", pos: "t", w: 174, h: 387, constraint: "on" }
        S003@{ img: "../../../references/eka/Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg", label: "003 · Isi data profil pasien", pos: "t", w: 174, h: 387, constraint: "on" }
        S001 -. "Login Sekarang" .-> S002
        S002 -. "Verifikasi belum terekam" .-> S003
    end

    subgraph Cari["Cari dokter dari Beranda"]
        direction TB
        S004@{ img: "../../../references/eka/Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg", label: "004 · Saran nama dokter", pos: "t", w: 174, h: 387, constraint: "on" }
        S005@{ img: "../../../references/eka/Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg", label: "005 · Saran spesialisasi", pos: "t", w: 174, h: 387, constraint: "on" }
        S006@{ img: "../../../references/eka/Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg", label: "006 · Dokter dan jadwal", pos: "t", w: 174, h: 387, constraint: "on" }
        S007@{ img: "../../../references/eka/Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg", label: "007 · Hasil pencarian drg", pos: "t", w: 174, h: 387, constraint: "on" }
        S011@{ img: "../../../references/eka/Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg", label: "011 · Hasil drg dengan foto", pos: "t", w: 174, h: 387, constraint: "on" }
        S012@{ img: "../../../references/eka/Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg", label: "012 · Hubungi Call Center", pos: "t", w: 174, h: 387, constraint: "on" }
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
        S008@{ img: "../../../references/eka/Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg", label: "008 · Daftar konsultasi kosong", pos: "t", w: 174, h: 387, constraint: "on" }
        S009@{ img: "../../../references/eka/Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg", label: "009 · Pilih pasien", pos: "t", w: 174, h: 387, constraint: "on" }
        S010@{ img: "../../../references/eka/Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg", label: "010 · Isi data pasien baru", pos: "t", w: 174, h: 387, constraint: "on" }
        S008 -. "Pilih pasien" .-> S009
        S009 -. "Tambah pasien" .-> S010
    end

    subgraph Menu["Tab Rekam Medis dan tab Akun"]
        direction TB
        S029@{ img: "../../../references/eka/Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg", label: "029 · Rekam Medis", pos: "t", w: 174, h: 387, constraint: "on" }
        S030@{ img: "../../../references/eka/Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg", label: "030 · Riwayat kunjungan kosong", pos: "t", w: 174, h: 387, constraint: "on" }
        S031@{ img: "../../../references/eka/Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg", label: "031 · Akun Saya", pos: "t", w: 174, h: 387, constraint: "on" }
        Tab(["Pilih tab"])
        Tab --- S029
        Tab --- S031
        S029 -. "Riwayat Kunjungan" .-> S030
    end

    subgraph Pesan["Buat janji konsultasi · Bekasi"]
        direction LR
        S013@{ img: "../../../references/eka/Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg", label: "013 · Pilih jadwal kunjungan", pos: "t", w: 174, h: 450, constraint: "on" }
        S014@{ img: "../../../references/eka/Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg", label: "014 · Tinjau pasien dan cara bayar", pos: "t", w: 174, h: 387, constraint: "on" }
        S015@{ img: "../../../references/eka/Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg", label: "015 · Konfirmasi janji temu", pos: "t", w: 174, h: 387, constraint: "on" }
        S013 -->|"Lanjutkan · langkah 2 dari 2"| S014
        S014 -. "Buat Janji Temu" .-> S015
    end

    subgraph Pribadi["Bayar mandiri · janji berhasil di Bekasi"]
        direction LR
        S016@{ img: "../../../references/eka/Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg", label: "016 · Janji berhasil dijadwalkan", pos: "t", w: 174, h: 387, constraint: "on" }
        S017@{ img: "../../../references/eka/Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg", label: "017 · Janji akan datang", pos: "t", w: 174, h: 387, constraint: "on" }
        S019@{ img: "../../../references/eka/Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg", label: "019 · Detail konsultasi", pos: "t", w: 174, h: 387, constraint: "on" }
        S018@{ img: "../../../references/eka/Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg", label: "018 · Konfirmasi kehadiran", pos: "t", w: 174, h: 387, constraint: "on" }
        S016 -. "Lihat Janji Temu" .-> S017
        S017 -. "Buka kartu janji" .-> S019
        S017 -. "Buka Hai Mobile" .-> S018
        S019 -. "Buka Hai Mobile" .-> S018
    end

    subgraph Batal["Status hadir dan pilihan pembatalan"]
        direction LR
        S032@{ img: "../../../references/eka/Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg", label: "032 · Akan hadir · Check-in", pos: "t", w: 174, h: 413, constraint: "on" }
        S033@{ img: "../../../references/eka/Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg", label: "033 · Periksa pembatalan", pos: "t", w: 174, h: 387, constraint: "on" }
        S034@{ img: "../../../references/eka/Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg", label: "034 · Janji dibatalkan", pos: "t", w: 174, h: 387, constraint: "on" }
        S032 -. "Batalkan Janji Temu" .-> S033
        S033 -. "Batalkan" .-> S034
    end

    subgraph Asuransi["Asuransi · janji berhasil di Permata Hijau"]
        direction LR
        S020@{ img: "../../../references/eka/Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg", label: "020 · Janji asuransi berhasil", pos: "t", w: 174, h: 387, constraint: "on" }
        S021@{ img: "../../../references/eka/Screenshot_2026-12-08-14-54-07-788_com.ekahospital.patientportal.jpg", label: "021 · Konfirmasi kehadiran", pos: "t", w: 174, h: 387, constraint: "on" }
        S020 -. "Tujuan pengalihan belum terekam" .-> S021
    end

    subgraph Data["Lengkapi data sebelum kunjungan"]
        direction LR
        S022@{ img: "../../../references/eka/Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg", label: "022 · Pengantar data pasien", pos: "t", w: 174, h: 387, constraint: "on" }
        S023@{ img: "../../../references/eka/Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg", label: "023 · Isi identitas dan penanggung jawab", pos: "t", w: 97, h: 690, constraint: "on" }
        S024@{ img: "../../../references/eka/Screenshot_2026-12-08-14-57-28-912_com.ekahospital.patientportal.jpg", label: "024 · Cari atau isi alamat", pos: "t", w: 174, h: 387, constraint: "on" }
        S022 -. "Lengkapi Data" .-> S023
        S023 -. "Masukkan alamat" .-> S024
    end

    subgraph Berkas["Siapkan berkas asuransi"]
        direction TB
        S026@{ img: "../../../references/eka/Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg", label: "026 · Form verifikasi asuransi", pos: "t", w: 174, h: 536, constraint: "on" }
        S025@{ img: "../../../references/eka/Screenshot_2026-12-08-14-58-21-629_com.ekahospital.patientportal.jpg", label: "025 · Rincian janji asuransi", pos: "t", w: 174, h: 387, constraint: "on" }
        S027@{ img: "../../../references/eka/Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg", label: "027 · Unggahan berhasil · berkas pendukung", pos: "t", w: 174, h: 387, constraint: "on" }
        S028@{ img: "../../../references/eka/Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg", label: "028 · Pernyataan biaya · belum disetujui", pos: "t", w: 89, h: 690, constraint: "on" }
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

    click S001 href "../../../references/eka/Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg" "Buka screenshot asli 001" _blank
    click S002 href "../../../references/eka/Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg" "Buka screenshot asli 002" _blank
    click S003 href "../../../references/eka/Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg" "Buka screenshot asli 003" _blank
    click S004 href "../../../references/eka/Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg" "Buka screenshot asli 004" _blank
    click S005 href "../../../references/eka/Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg" "Buka screenshot asli 005" _blank
    click S006 href "../../../references/eka/Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg" "Buka screenshot asli 006" _blank
    click S007 href "../../../references/eka/Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg" "Buka screenshot asli 007" _blank
    click S008 href "../../../references/eka/Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg" "Buka screenshot asli 008" _blank
    click S009 href "../../../references/eka/Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg" "Buka screenshot asli 009" _blank
    click S010 href "../../../references/eka/Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg" "Buka screenshot asli 010" _blank
    click S011 href "../../../references/eka/Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg" "Buka screenshot asli 011" _blank
    click S012 href "../../../references/eka/Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg" "Buka screenshot asli 012" _blank
    click S013 href "../../../references/eka/Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg" "Buka screenshot asli 013" _blank
    click S014 href "../../../references/eka/Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg" "Buka screenshot asli 014" _blank
    click S015 href "../../../references/eka/Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg" "Buka screenshot asli 015" _blank
    click S016 href "../../../references/eka/Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg" "Buka screenshot asli 016" _blank
    click S017 href "../../../references/eka/Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg" "Buka screenshot asli 017" _blank
    click S018 href "../../../references/eka/Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg" "Buka screenshot asli 018" _blank
    click S019 href "../../../references/eka/Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg" "Buka screenshot asli 019" _blank
    click S020 href "../../../references/eka/Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg" "Buka screenshot asli 020" _blank
    click S021 href "../../../references/eka/Screenshot_2026-12-08-14-54-07-788_com.ekahospital.patientportal.jpg" "Buka screenshot asli 021" _blank
    click S022 href "../../../references/eka/Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg" "Buka screenshot asli 022" _blank
    click S023 href "../../../references/eka/Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg" "Buka screenshot asli 023" _blank
    click S024 href "../../../references/eka/Screenshot_2026-12-08-14-57-28-912_com.ekahospital.patientportal.jpg" "Buka screenshot asli 024" _blank
    click S025 href "../../../references/eka/Screenshot_2026-12-08-14-58-21-629_com.ekahospital.patientportal.jpg" "Buka screenshot asli 025" _blank
    click S026 href "../../../references/eka/Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg" "Buka screenshot asli 026" _blank
    click S027 href "../../../references/eka/Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg" "Buka screenshot asli 027" _blank
    click S028 href "../../../references/eka/Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg" "Buka screenshot asli 028" _blank
    click S029 href "../../../references/eka/Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg" "Buka screenshot asli 029" _blank
    click S030 href "../../../references/eka/Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg" "Buka screenshot asli 030" _blank
    click S031 href "../../../references/eka/Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg" "Buka screenshot asli 031" _blank
    click S032 href "../../../references/eka/Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg" "Buka screenshot asli 032" _blank
    click S033 href "../../../references/eka/Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg" "Buka screenshot asli 033" _blank
    click S034 href "../../../references/eka/Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg" "Buka screenshot asli 034" _blank
```

