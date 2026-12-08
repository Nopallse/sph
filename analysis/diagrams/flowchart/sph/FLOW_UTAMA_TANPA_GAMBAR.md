# SPH Mobile · Usulan alur utama pasien rawat jalan

```mermaid
---
config:
  theme: base
  themeVariables:
    fontFamily: "Segoe UI, Arial, sans-serif"
    fontSize: "16px"
    primaryTextColor: "#173749"
    lineColor: "#486477"
    edgeLabelBackground: "#ffffff"
    clusterBkg: "#f6f9fb"
    clusterBorder: "#97aeb9"
  flowchart:
    htmlLabels: false
    useMaxWidth: true
    nodeSpacing: 28
    rankSpacing: 37
    curve: linear
    subGraphTitleMargin:
      top: 7
      bottom: 12
---
flowchart TD
    accTitle: Usulan alur SPH Mobile dari beranda sampai akhir kunjungan rawat jalan
    accDescr: Baca dari atas ke bawah. Setelah melihat jadwal, pasien dapat berhenti atau mencari cara mendaftar. Booking di aplikasi merupakan usulan. Pada hari kunjungan, empat label mengikuti indikator EKA. Hanya Check-in yang disorot pada bukti EKA. Proses yang berlaku di SPH dan tanda kunjungan selesai masih perlu dikonfirmasi.

    subgraph Akses["1 · Mulai di beranda"]
        Beranda(["Beranda SPH Mobile<br/>Usulan aplikasi"])
        Masuk["Masuk atau daftar"]
        Profil["Isi data profil pasien"]
        Cari["Cari dokter atau poliklinik"]
        Jadwal["Lihat jadwal praktik dokter<br/>Acuan situs SPH · harian atau mingguan"]:::bukti
        Beranda -.-> Masuk
        Masuk -.-> Profil
        Profil -.-> Cari
        Beranda -. "Langsung cari dokter" .-> Cari
        Cari -.-> Jadwal
    end

    subgraph Pesan["2 · Buat janji rawat jalan"]
        Waktu["Pilih tanggal dan waktu kunjungan"]
        Pasien["Pilih pasien"]
        Tambah["Isi data pasien baru"]
        Tinjau["Periksa dokter, jadwal,<br/>pasien dan cara bayar"]
        Kirim["Konfirmasi permintaan janji"]
        Waktu -.-> Pasien
        Pasien -. "Gunakan profil yang ada" .-> Tinjau
        Pasien -. "Tambah profil" .-> Tambah
        Tambah -.-> Tinjau
        Tinjau -.-> Kirim
    end

    subgraph Kelola["3 · Kelola janji yang sudah terkonfirmasi"]
        Detail["Lihat janji yang akan datang<br/>dan buka detailnya"]
        Hadir["Konfirmasi akan hadir"]
        Petunjuk["Lihat petunjuk kedatangan"]
        Berkas["Lengkapi data dan unggah berkas<br/>Hasil verifikasi belum terlihat"]
        Batal["Periksa lalu konfirmasi pembatalan"]
        Dibatalkan(["Lihat status janji dibatalkan"])
        Detail -. "Akan hadir" .-> Hadir
        Hadir -.-> Petunjuk
        Hadir -. "Jika penjamin mensyaratkan berkas" .-> Berkas
        Detail -. "Batalkan janji" .-> Batal
        Batal -.-> Dibatalkan
    end

    Kanal["Pendaftaran untuk berobat saat ini<br/>Kanal SPH perlu dikonfirmasi"]:::validasi

    subgraph Kunjungan["4 · Hari kunjungan · urutan indikator EKA"]
        direction LR
        Cek["1 · Check-in<br/>Bagaimana pasien<br/>melapor saat tiba?"]:::validasi
        Poli["2 · Poliklinik<br/>Bagaimana pasien<br/>dipanggil ke poli?"]:::validasi
        Bayar["3 · Pembayaran<br/>Jika ada tagihan,<br/>kapan dan di mana dibayar?"]:::validasi
        Obat["4 · Obat<br/>Jika ada resep,<br/>bagaimana obat diterima?"]:::validasi
        Cek --- Poli
        Poli --- Bayar
        Bayar --- Obat
    end

    subgraph Akhir["5 · Akhir kunjungan dan riwayat"]
        Selesai(["Apa tanda kunjungan selesai di SPH?"]):::validasi
        Riwayat["Buka Rekam Medis<br/>Riwayat kunjungan, hasil lab,<br/>hasil radiologi atau obat"]
        Selesai -. "Jika SPH menyediakan akses riwayat" .-> Riwayat
    end

    Jadwal -. "Ingin berobat" .-> Kanal
    Jadwal -. "Jika booking tersedia di aplikasi" .-> Waktu
    Kirim -. "Jika janji dikonfirmasi" .-> Detail
    Petunjuk -. "Saat pasien tiba" .-> Kunjungan
    Kanal -. "Saat pasien tiba" .-> Kunjungan
    Kunjungan -. "Setelah layanan yang diperlukan" .-> Selesai

    classDef default fill:#ffffff,stroke:#5d7a8b,color:#173749,stroke-width:1.4px
    classDef bukti fill:#e6f5ef,stroke:#39755c,color:#183e30,stroke-width:2px
    classDef validasi fill:#fff4dc,stroke:#956f29,color:#513b14,stroke-width:1.6px,stroke-dasharray:5 3
    style Akses fill:#f3f8fa,stroke:#87a7b4,color:#173749
    style Pesan fill:#faf7f0,stroke:#b29d6e,color:#483a19
    style Kelola fill:#f2f6fb,stroke:#92a6bc,color:#233c54
    style Kunjungan fill:#faf8f3,stroke:#99845f,color:#483a19
    style Akhir fill:#f3f7f9,stroke:#8ba3ad,color:#173749

    %% Sumber EKA. Tiap baris memasangkan simpul usulan dengan file asli.
    %% Beranda, Masuk, Profil: Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg
    %% Cari, Jadwal: Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg
    %% Waktu, Pasien, Tambah: Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg
    %% Tinjau, Kirim: Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg
    %% Hasil EKA pada percobaan lain: Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg. Sesuai klarifikasi, 016 bukan hasil percobaan 013–014. Hasil dari 015 belum terekam.
    %% Detail, Hadir, Petunjuk: Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg
    %% Berkas: Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg
    %% Batal, Dibatalkan: Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg
    %% Cek, Poli, Bayar, Obat: Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg. Keempat label terlihat dalam satu layar. Hanya Check-in yang disorot. Garis tanpa panah merepresentasikan urutan tampilan tersebut. 
    %% Riwayat: Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg, Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg
    %% Not observed in supplied references — check-in SPH selesai, perpindahan antarunit, bukti pembayaran, penyerahan obat kepada pasien, kriteria penutupan kunjungan, atau riwayat SPH yang terisi.
    %% Not observed in supplied references — kanal pendaftaran SPH saat ini, form Pasien Baru pada video SPH, layar sesudah Selanjutnya, atau bukti transaksi SPH Mobile.
```

Pasien yang hanya mencari jadwal bisa berhenti di sana. Panah putus-putus menunjukkan usulan alur (**INFERRED · Medium**). Garis tanpa panah pada bagian 4 menunjukkan urutan label EKA (**OBSERVED · High**). Kotak berbingkai putus-putus menandai pertanyaan untuk SPH (**NEEDS VALIDATION · Low**). [Alur acuan EKA](../FLOW_UTAMA_TANPA_GAMBAR.md)

**Sumber dan batas bukti**

- **OBSERVED · High — situs SPH.** SPH memublikasikan jadwal praktik, menyediakan layanan laboratorium dan radiologi, serta melayani resep rawat jalan di farmasi. [Jadwal harian](https://semenpadanghospital.co.id/jadwal-dokter-harian/) · [Jadwal mingguan](https://semenpadanghospital.co.id/jadwal-dokter-mingguan/) · [Laboratorium](https://semenpadanghospital.co.id/layanan/laboratorium/) · [Radiologi](https://semenpadanghospital.co.id/layanan/radiologi/) · [Farmasi](https://semenpadanghospital.co.id/layanan/farmasi/)
- **OBSERVED · High — booking web lama.** Video menampilkan pilihan pasien lama/baru, kolom rekam medis atau KTP dan tanggal lahir untuk pasien lama (00:10–00:19), serta instruksi daftar ulang di loket pada hari kunjungan (00:32–00:35). Pemberi referensi mengonfirmasi kanal ini sudah nonaktif. [WhatsApp Video 2026-12-08 at 16.44.20.mp4](../../../../references/sph/WhatsApp%20Video%202026-12-08%20at%2016.44.20.mp4)
- **OBSERVED · High — aplikasi EKA.** Hanya **Check-in** yang disorot. Ada instruksi mengambil antrean Admission saat tiba. Tiga tahap berikutnya terlihat sebagai label. Di Rekam Medis ada menu riwayat, hasil lab, hasil radiologi dan obat. Contoh riwayat yang terekam masih kosong. [EKA 032 · indikator kunjungan](../../../../references/eka/Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg) · [EKA 029 · menu](../../../../references/eka/Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg) · [EKA 030 · riwayat kosong](../../../../references/eka/Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg)
- **NEEDS VALIDATION · Low — operasional SPH.** Syarat login dan booking, proses kedatangan, alur pasien per penjamin, jalur tanpa resep, dan penanda kunjungan selesai perlu dikonfirmasi. [Pertanyaan untuk SPH](../../../../presentation/OPEN_QUESTIONS.md) · [Pemetaan EKA ke SPH](../../../EKA_TO_SPH_MAPPING.md)
