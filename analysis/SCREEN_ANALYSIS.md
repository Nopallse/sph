# Analisis per layar EKA Hospital

**OBSERVED · High** untuk isi yang terbaca pada JPG. **INFERRED · Medium** untuk tujuan pengguna, pengelompokan dan hubungan yang didukung label atau konteks yang sama. **NEEDS VALIDATION · Low** untuk celah yang meminta bukti tambahan. Kalimat *Not observed in supplied references* menandai bukti yang belum tersedia.

Setiap bagian merujuk satu JPG. Kontrol utama dan sekunder adalah peran yang ditafsirkan dari posisi atau label (**INFERRED · Medium**). Nama kontrol, teks, keadaan dan susunan yang terlihat adalah **OBSERVED · High**. Pernyataan tentang kemudahan penggunaan merupakan penilaian **INFERRED · Medium**. Pengujian pembaca layar, kontras terukur dan respons sentuh memerlukan perangkat.

**Batas bersama.** Untuk seluruh entri, hasil navigasi setelah ketukan, validasi saat pengiriman, error, loading, keadaan kosong dan hasil sukses yang tidak disebutkan di entri tersebut berstatus **NEEDS VALIDATION · Low** — *Not observed in supplied references*. Perbedaan dua gambar membantu menyusun hipotesis transisi. Urutan langkah yang tertulis dan keadaan akhir yang ditampilkan dapat dibaca langsung.

## Sumber bukti

Tautan Sumber pada tiap entri membuka nama file asli yang tercantum di [inventaris](SCREEN_INVENTORY.md).

## EKA-SCR-001 · Beranda

Sumber · [Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg)  
Modul · Beranda dan layanan

- **Tujuan pengguna · INFERRED · Medium.** Menemukan layanan atau mulai mencari dokter.
- **Titik masuk atau konteks.** Belum diketahui bagaimana aplikasi dibuka. Tab Beranda ditandai aktif. **NEEDS VALIDATION · Low** untuk jalur masuk.
- **Tampilan · OBSERVED · High.** Login Sekarang, Emergency, promosi, Buat Janji Temu (pencarian dokter/spesialisasi, AI Search, pencarian berdasarkan filter), Video Untuk Anda, Paket Kesehatan, Pusat Unggulan, Rumah Sakit Kami, Appointment Center dan lima tab bawah.
- **Aksi utama.** Cari dokter/spesialisasi atau berdasarkan filter.
- **Aksi sekunder.** Login Sekarang, Emergency, AI Search, Lihat Semua pada video, Selengkapnya pada rumah sakit, telepon/salin nomor, serta tab bawah.
- **Keadaan dan hasil.** Ajakan login terlihat. Kondisi saat sudah masuk belum tertangkap pada Beranda.
- **Catatan UX.** Tiga pilihan pencarian muncul bersama. Label Selengkapnya pada kartu rumah sakit terpotong antarbaris.

## EKA-SCR-002 · Masuk/Daftar

Sumber · [Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg)  
Modul · Akses akun dan profil awal

- **Tujuan pengguna · INFERRED · Medium.** Masuk atau memulai pendaftaran.
- **Titik masuk atau konteks.** Ajakan Login Sekarang di 001 merupakan pintu masuk yang sesuai. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Kolom Email / Nomor Handphone Anda, tombol Masuk, Masuk Dengan Google, tautan Syarat dan Ketentuan serta Kebijakan Privasi.
- **Aksi utama.** Isi alamat email atau nomor handphone lalu pilih Masuk, atau pilih Masuk Dengan Google.
- **Aksi sekunder.** Kembali dan buka tautan ketentuan atau privasi.
- **Keadaan dan hasil.** Kolom kosong. Cara verifikasi setelah mengirim identitas belum terlihat.
- **Catatan UX.** Satu kolom menerima dua jenis identitas menurut labelnya. Belum ada contoh pesan kesalahan.

## EKA-SCR-003 · Hubungkan Profil Pasien Anda

Sumber · [Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg)  
Modul · Akses akun dan profil awal

- **Tujuan pengguna · INFERRED · Medium.** Menghubungkan akun dengan profil pasien.
- **Titik masuk atau konteks.** 002 merupakan kandidat konteks akses akun. Metode masuk dan langkah di antaranya belum diketahui. **NEEDS VALIDATION · Low** untuk jalur masuk.
- **Tampilan · OBSERVED · High.** NIK (Opsional), nama lengkap, tanggal lahir, nomor handphone, email, jenis kelamin, persetujuan penggunaan data dan Selanjutnya. Sebagian kolom sudah berisi nilai.
- **Aksi utama.** Isi data, tinjau persetujuan dan lanjutkan.
- **Aksi sekunder.** Kembali atau buka pilihan jenis kelamin.
- **Keadaan dan hasil.** Persetujuan kosong dan tombol Selanjutnya berwarna abu-abu. Tanggal dan email terisi tanpa bukti asal nilai.
- **Catatan UX.** NIK ditandai opsional, sementara beberapa label memakai bintang. Keterbacaan teks persetujuan perlu diuji.

## EKA-SCR-004 · Pencarian dengan saran dokter

Sumber · [Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg)  
Modul · Pencarian dokter

- **Tujuan pengguna · INFERRED · Medium.** Menemukan dokter berdasarkan potongan nama.
- **Titik masuk atau konteks.** Pencarian dokter/spesialisasi di 001 merupakan kandidat akses. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Kolom berisi “dre”, daftar Dokter Terkait dengan nama dan spesialisasi, kontrol hapus dan mikrofon.
- **Aksi utama.** Ketik kata kunci atau pilih salah satu saran dokter.
- **Aksi sekunder.** Hapus kata kunci, gunakan mikrofon atau kembali.
- **Keadaan dan hasil.** Daftar saran dokter terlihat. Tujuan setelah memilih nama belum terlihat.
- **Catatan UX.** Spesialisasi di setiap baris membantu membedakan nama yang serupa.

## EKA-SCR-005 · Pencarian dengan saran spesialisasi

Sumber · [Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg)  
Modul · Pencarian dokter

- **Tujuan pengguna · INFERRED · Medium.** Menemukan dokter melalui spesialisasi.
- **Titik masuk atau konteks.** Pencarian di 001 merupakan kandidat akses. Kata kuncinya berbeda dari 004. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Kolom berisi “kuli”, bagian Spesialisasi Terkait dengan label Kulit dan Kelamin, keyboard terbuka, tombol hapus dan mikrofon.
- **Aksi utama.** Pilih Kulit dan Kelamin dari saran.
- **Aksi sekunder.** Ubah atau hapus teks, gunakan mikrofon atau kembali.
- **Keadaan dan hasil.** Saran tetap terlihat di atas keyboard.
- **Catatan UX.** Nama spesialisasi ditampilkan lengkap sebelum pengguna melihat daftar dokter.

## EKA-SCR-006 · Hasil pencarian dengan filter spesialisasi

Sumber · [Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg)  
Modul · Pencarian dokter

- **Tujuan pengguna · INFERRED · Medium.** Membandingkan dokter dalam satu spesialisasi.
- **Titik masuk atau konteks.** Nama chip sama dengan saran pada 005. Ketukan untuk mengaktifkannya belum terlihat. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Filter [1], chip Kulit dan Kelamin, 35 hasil, kartu dokter dengan spesialisasi, rumah sakit, keterangan Tersedia hari ini, jadwal praktik dan Buat Janji.
- **Aksi utama.** Periksa jadwal dan pilih Buat Janji pada kartu.
- **Aksi sekunder.** Ubah filter, hapus chip, cari lagi, buka/tutup jadwal atau gunakan Tampilkan semua jadwal.
- **Keadaan dan hasil.** Kartu pertama menampilkan jadwal terbuka. Angka 35 hanya berlaku pada tangkapan ini.
- **Catatan UX.** Jumlah filter dan nama spesialisasi sama-sama terlihat sehingga konteks hasil dapat ditelusuri.

## EKA-SCR-007 · Hasil pencarian kata kunci “drg” dengan ilustrasi

Sumber · [Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg)  
Modul · Pencarian dokter

- **Tujuan pengguna · INFERRED · Medium.** Menilai opsi dokter gigi dari hasil pencarian.
- **Titik masuk atau konteks.** Kolom menunjukkan kueri drg. Cara kueri dikirim belum terlihat. **NEEDS VALIDATION · Low** untuk jalur masuk.
- **Tampilan · OBSERVED · High.** 88 hasil, filter, kartu bergambar ilustrasi dokter, nama, spesialisasi, lokasi, jadwal dan Buat Janji.
- **Aksi utama.** Bandingkan jadwal atau pilih Buat Janji.
- **Aksi sekunder.** Filter, buka/tutup jadwal dan Tampilkan semua jadwal.
- **Keadaan dan hasil.** Kartu pertama terbuka dan kartu kedua ringkas. Bandingkan foto di 011. Penyebab perbedaan belum terbukti.
- **Catatan UX.** Nama dokter dan spesialisasi tetap tertulis ketika gambar kartu berupa ilustrasi.

## EKA-SCR-008 · Janji Temu · konsultasi kosong

Sumber · [Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg)  
Modul · Daftar janji dan pemilihan pasien

- **Tujuan pengguna · INFERRED · Medium.** Melihat janji untuk pasien aktif atau memulai pemesanan.
- **Titik masuk atau konteks.** Tab Janji Temu ditandai aktif. Langkah masuk tidak terekam. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Pemilih pasien, ikon lonceng, tab Konsultasi Dokter aktif dan Medical Check Up, pesan Belum Ada Konsultasi Dokter, Buat Janji dan navigasi bawah.
- **Aksi utama.** Buat Janji atau periksa tab konsultasi.
- **Aksi sekunder.** Pilih pasien, buka Medical Check Up, lonceng atau tab bawah.
- **Keadaan dan hasil.** Keadaan kosong hanya terbukti pada Konsultasi Dokter untuk profil yang ditampilkan.
- **Catatan UX.** Pesan kosong disertai aksi Buat Janji. Teks penjelas juga menyebut skrining dan vaksin.

## EKA-SCR-009 · Pilih Pasien di atas daftar janji

Sumber · [Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg)  
Modul · Daftar janji dan pemilihan pasien

- **Tujuan pengguna · INFERRED · Medium.** Memeriksa pasien aktif atau memulai penambahan pasien.
- **Titik masuk atau konteks.** Latar panel sama dengan daftar konsultasi kosong 008. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Panel Pilih Pasien menutupi sebagian layar konsultasi kosong, satu profil bertanda Dipilih, kontrol tutup dan tombol “+ Tambah Pasi...” yang terpotong.
- **Aksi utama.** Periksa pilihan pasien atau gunakan tombol tambah.
- **Aksi sekunder.** Tutup panel.
- **Keadaan dan hasil.** Satu profil bertanda Dipilih. Hasil pergantian ke profil lain belum terlihat.
- **Catatan UX.** Status aktif memakai tanda centang dan teks. Pemotongan label mengurangi kejelasan aksi tambah.

## EKA-SCR-010 · Tambah Pasien

Sumber · [Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg)  
Modul · Daftar janji dan pemilihan pasien

- **Tujuan pengguna · INFERRED · Medium.** Menambahkan data pasien yang akan dikelola.
- **Titik masuk atau konteks.** Tombol tambah di 009 sesuai dengan judul ini. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Kolom nama lengkap, tanggal lahir dan NIK dengan akhir label terpotong, pernyataan persetujuan dari pemilik data, Pelajari Lebih Lanjut dan Selanjutnya.
- **Aksi utama.** Isi identitas, tinjau persetujuan dan lanjutkan.
- **Aksi sekunder.** Kembali atau baca Pelajari Lebih Lanjut.
- **Keadaan dan hasil.** Kolom dan persetujuan kosong. Selanjutnya berwarna abu-abu. Penyimpanan belum terlihat.
- **Catatan UX.** Nama dan tanggal lahir memiliki tanda bintang. Teks status NIK tidak terbaca utuh.

## EKA-SCR-011 · Hasil pencarian kata kunci “drg” dengan foto

Sumber · [Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg)  
Modul · Pencarian dokter

- **Tujuan pengguna · INFERRED · Medium.** Membandingkan jadwal sebelum membuat janji.
- **Titik masuk atau konteks.** Kueri dan dua kartu teratas cocok dengan 007. Cara layar ditampilkan kembali belum diketahui. **NEEDS VALIDATION · Low** untuk jalur masuk.
- **Tampilan · OBSERVED · High.** 88 hasil “drg”, dokter dan jadwal pada dua kartu teratas sesuai 007. Foto dokter terlihat pada kartu.
- **Aksi utama.** Periksa jadwal atau pilih Buat Janji.
- **Aksi sekunder.** Filter, buka/tutup jadwal dan Tampilkan semua jadwal.
- **Keadaan dan hasil.** Daftar dengan foto terlihat. Perubahan ilustrasi menjadi foto tidak membuktikan proses loading.
- **Catatan UX.** Label Buat Janji berulang untuk tiap kartu. Konteks dokter ada di bagian atas kartu.

## EKA-SCR-012 · Buat Janji Temu Lewat Telepon

Sumber · [Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg)  
Modul · Pencarian dokter

- **Tujuan pengguna · INFERRED · Medium.** Mengetahui cara membuat janji untuk dokter pada dialog.
- **Titik masuk atau konteks.** Latar daftar rekomendasi terlihat. Kontrol pemicu belum diketahui. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Dialog di atas Rekomendasi Dokter menyebut dokter onkologi radiasi di EKA Hospital BSD dan mengarahkan ke Call Center.
- **Aksi utama.** Hubungi Call Center.
- **Aksi sekunder.** Tutup dialog.
- **Keadaan dan hasil.** Arahan telepon terlihat. Sambungan telepon maupun hasil pemesanan belum terlihat.
- **Catatan UX.** Dialog menyebut dokter dan lokasi sehingga tujuan kontak dapat diperiksa.

## EKA-SCR-013 · Pilih Jadwal Kunjungan · Langkah 1 dari 2

Sumber · [Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg)  
Modul · Pembuatan janji

- **Tujuan pengguna · INFERRED · Medium.** Memilih lokasi, tanggal dan waktu konsultasi.
- **Titik masuk atau konteks.** Kartu dokter pada 006/007/011 memiliki Buat Janji. Kartu untuk dokter yang dipilih di sini belum diidentifikasi. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Dokter gigi dan tautan profil, lokasi EKA Hospital Bekasi, kalender Desember 2026 dengan legenda ketersediaan, empat pilihan waktu, ringkasan dan Lanjutkan.
- **Aksi utama.** Pilih lokasi, tanggal dan waktu, lalu Lanjutkan.
- **Aksi sekunder.** Lihat Profil Dokter, ubah bulan atau kembali.
- **Keadaan dan hasil.** 23 Desember dan 15.00–16.00 tampak terpilih serta diulang di ringkasan.
- **Catatan UX.** Ringkasan mengulang pilihan. Ketersediaan tanggal dibedakan dengan tampilan angka dan legenda.

## EKA-SCR-014 · Selesaikan Janji Temu · Langkah 2 dari 2

Sumber · [Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg)  
Modul · Pembuatan janji

- **Tujuan pengguna · INFERRED · Medium.** Meninjau pasien, kondisi dan tipe pembayaran sebelum mengajukan janji.
- **Titik masuk atau konteks.** Langkah 1 di 013 memuat dokter, lokasi, tanggal dan rentang yang sama. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Ringkasan dokter, Bekasi, 23 Desember 15.00–16.00, pemilih pasien, Detail Pertanyaan dengan status Dijawab, Self Paid / Bayar Mandiri dan Insurance / Asuransi (Non-BPJS).
- **Aksi utama.** Tinjau informasi dan pilih Buat Janji Temu.
- **Aksi sekunder.** Ganti pasien, buka Detail Pertanyaan, pilih tipe pembayaran atau kembali.
- **Keadaan dan hasil.** Tanda centang ada pada Asuransi. Baris Bayar Mandiri menampilkan Pilih. Isi kuesioner tidak terlihat.
- **Catatan UX.** Status Dijawab memiliki teks dan ikon. Pilihan asuransi dibatasi dengan label Non-BPJS pada layar ini.

## EKA-SCR-015 · Konfirmasi Janji Temu

Sumber · [Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg)  
Modul · Pembuatan janji

- **Tujuan pengguna · INFERRED · Medium.** Memeriksa keputusan sebelum mengonfirmasi pemesanan.
- **Titik masuk atau konteks.** Langkah 2 dan ringkasan Bekasi tampak di belakang panel. Pemicu yang sesuai ada di 014. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Panel konfirmasi menutupi langkah 2. Teks meminta pengguna memeriksa data. Tombol Periksa Lagi dan Konfirmasi Janji Temu terlihat.
- **Aksi utama.** Konfirmasi Janji Temu.
- **Aksi sekunder.** Periksa Lagi.
- **Keadaan dan hasil.** Panel konfirmasi terbuka. Pilihan penjamin aktual di balik panel tidak dapat dipastikan.
- **Catatan UX.** Tombol pemeriksaan ulang dan konfirmasi memakai label berbeda. Ringkasan di latar diredupkan.

## EKA-SCR-016 · Janji Temu Berhasil Dijadwalkan · bayar mandiri

Sumber · [Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg)  
Modul · Pembuatan janji

- **Tujuan pengguna · INFERRED · Medium.** Memastikan janji tercatat dan melihat detailnya.
- **Titik masuk atau konteks.** 016 berasal dari percobaan berbeda dari 013–014 menurut klarifikasi pemberi referensi, 8 Desember 2026 (High). **NEEDS VALIDATION · Low** untuk langkah pemesanan yang menghasilkan bukti bayar mandiri ini.
- **Tampilan · OBSERVED · High.** Tanda centang hijau, pesan berhasil, dokter gigi di Bekasi, 23 Desember 2026 pukul 15.30–16.00, Self Paid / Bayar Mandiri, Lihat Janji Temu dan Halaman Utama.
- **Aksi utama.** Lihat Janji Temu.
- **Aksi sekunder.** Halaman Utama.
- **Keadaan dan hasil.** Keberhasilan penjadwalan dinyatakan pada layar. Tidak ada bukti transaksi pembayaran.
- **Catatan UX.** Dokter, jadwal dan metode bayar disajikan bersama sehingga pengguna dapat memeriksa tiga rincian janji pada bukti berhasil.

## EKA-SCR-017 · Janji Temu · konsultasi akan datang

Sumber · [Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg)  
Modul · Pengelolaan janji dan kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Menemukan janji mendatang dan aksi pengelolaannya.
- **Titik masuk atau konteks.** Tab Janji Temu aktif. Lihat Janji Temu di 016 merupakan kandidat pintu masuk. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Kartu Akan Datang menunjukkan dokter gigi, lokasi Bekasi, tanggal dan pukul 15.30. Ada chevron, Buka Hai Mobile, Tambah ke Kalender, pemilih pasien dan tab konsultasi/MCU.
- **Aksi utama.** Buka kartu janji atau pilih Buka Hai Mobile.
- **Aksi sekunder.** Tambah ke Kalender, Buat Janji, ganti pasien atau tab.
- **Keadaan dan hasil.** Status Akan Datang tertulis. Ekspor kalender belum terlihat.
- **Catatan UX.** Ada dua akses pada kartu selain chevron. Tujuan Hai Mobile tidak dijelaskan pada label.

## EKA-SCR-018 · Konfirmasi Kehadiran Anda! · pribadi

Sumber · [Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg)  
Modul · Pengelolaan janji dan kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Menentukan kehadiran untuk janji bayar pribadi.
- **Titik masuk atau konteks.** 017 dan 019 memiliki Buka Hai Mobile dan detail janji yang cocok. Jalur masuk persis belum terlihat. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Kartu dokter gigi di Bekasi, tanggal dan jam, tipe Pribadi, profil pasien, Ya, Saya Akan Hadir, Batalkan Janji Temu serta arahan WhatsApp untuk mengubah jadwal.
- **Aksi utama.** Ya, Saya Akan Hadir.
- **Aksi sekunder.** Batalkan Janji Temu atau tutup. Teks menjelaskan kanal perubahan jadwal.
- **Keadaan dan hasil.** Permintaan konfirmasi terlihat. Belum ada hasil ketukan pada layar ini.
- **Catatan UX.** Kehadiran dan pembatalan diberi label tersendiri. Informasi perubahan jadwal berada di bawah aksi utama.

## EKA-SCR-019 · Detail Konsultasi Dokter

Sumber · [Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg)  
Modul · Pengelolaan janji dan kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Meninjau satu konsultasi dan memilih tindak lanjut.
- **Titik masuk atau konteks.** Kartu dengan chevron di 017 cocok dengan detail ini. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Pasien, tanggal 23 Desember 2026 pukul 15.30–16.00, lokasi Bekasi, dokter gigi, metode Self Paid / Bayar Mandiri, kalender, pembatalan dan Buka Hai Mobile.
- **Aksi utama.** Buka Hai Mobile.
- **Aksi sekunder.** Tambah ke Kalender, Batalkan Janji Temu atau kembali.
- **Keadaan dan hasil.** Rincian janji terlihat. Hasil kalender dan tombol batal dari layar detail belum ditangkap.
- **Catatan UX.** Rentang waktu dan metode pembayaran terlihat pada satu layar.

## EKA-SCR-020 · Janji Temu Telah Berhasil Dibuat · asuransi

Sumber · [Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg)  
Modul · Pembuatan janji

- **Tujuan pengguna · INFERRED · Medium.** Memastikan janji asuransi terbentuk dan mengetahui langkah dokumen.
- **Titik masuk atau konteks.** Langkah pemilihan slot dan konfirmasi untuk janji dokter ini belum terlihat. **NEEDS VALIDATION · Low** untuk jalur masuk.
- **Tampilan · OBSERVED · High.** Pesan berhasil, instruksi melengkapi dokumen online maksimal satu hari sebelum janji, Lengkapi Dokumen Sekarang, teks pengalihan otomatis (2s), ringkasan Permata Hijau 17 Desember 20.00–20.06 dan Asuransi.
- **Aksi utama.** Lengkapi Dokumen Sekarang.
- **Aksi sekunder.** Teks menyebut pengalihan otomatis. Tujuan aktual setelah hitung mundur belum terekam.
- **Keadaan dan hasil.** Keberhasilan pembuatan janji asuransi terlihat. Persetujuan penjamin belum terbukti.
- **Catatan UX.** Ada tombol untuk bertindak segera di samping pesan pengalihan berbatas waktu.

## EKA-SCR-021 · Konfirmasi Kehadiran Anda! · asuransi

Sumber · [Screenshot_2026-12-08-14-54-07-788_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-07-788_com.ekahospital.patientportal.jpg)  
Modul · Data pasien pra-kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Memberi keputusan hadir untuk janji asuransi.
- **Titik masuk atau konteks.** Rincian dokter, lokasi, awal waktu dan penjamin cocok dengan 020. Pengalihan langsung belum terlihat. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Dokter di Permata Hijau, 17 Desember 2026 pukul 20.00, tipe Asuransi, profil pasien, Ya, Saya Akan Hadir, Batalkan Janji Temu dan arahan WhatsApp.
- **Aksi utama.** Ya, Saya Akan Hadir.
- **Aksi sekunder.** Batalkan Janji Temu atau tutup. WhatsApp disebut untuk ubah jadwal.
- **Keadaan dan hasil.** Form konfirmasi terlihat. Hasil langsung setiap pilihan belum terlihat.
- **Catatan UX.** Kartu menyertakan jenis bayar sehingga konteks janji dapat dicek sebelum menyatakan hadir.

## EKA-SCR-022 · Lengkapi Data Pasien Anda · dialog pengantar

Sumber · [Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg)  
Modul · Data pasien pra-kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Memahami permintaan data sebelum melanjutkan.
- **Titik masuk atau konteks.** Latar Lengkapi Data Pasien terlihat. Pemicu dari halaman kehadiran belum terbukti. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Dialog menjelaskan tujuan melengkapi data, termasuk proses pendaftaran dan akses pantau kunjungan. Di belakangnya ada Identitas Pasien dengan indikator 10 PERLU DIISI.
- **Aksi utama.** Lengkapi Data.
- **Aksi sekunder.** Kontrol tutup tampak pada header layar di belakang dialog. Aksesnya saat dialog terbuka belum diketahui.
- **Keadaan dan hasil.** Dialog terbuka dengan hitungan identitas 10. Bandingkan keadaan lain di 023.
- **Catatan UX.** Alasan permintaan data diberikan sebelum formulir yang panjang.

## EKA-SCR-023 · Lengkapi Data Pasien · formulir panjang

Sumber · [Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg)  
Modul · Data pasien pra-kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Melengkapi data administrasi pasien dan penanggung jawab.
- **Titik masuk atau konteks.** Formulir terlihat sebagai latar pada 022. Cara data terisi belum diketahui. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Identitas Pasien, bagian identitas penanggung jawab dengan akhir judul terpotong dan Informasi Tambahan. Ada foto KTP dan isi otomatis, jenis/nomor identitas, kontak, data lahir, alamat, hubungan, opsi salin data, golongan darah, perkawinan, agama, kewarganegaraan, pendidikan, pekerjaan dan telepon. Ada catatan KIA dan identitas orang tua.
- **Aksi utama.** Isi data kemudian pilih Simpan.
- **Aksi sekunder.** Foto KTP Dan Isi Otomatis, gunakan data pasien untuk penanggung jawab, buka alamat, batalkan janji atau tutup.
- **Keadaan dan hasil.** Indikator tiga bagian masing-masing 5, 6 dan 5 PERLU DIISI. Sebagian kolom terisi. Banner menyatakan Akan Hadir. Hasil Simpan tidak terlihat.
- **Catatan UX.** Indikator per bagian membantu menemukan pekerjaan tersisa pada formulir panjang. Satu judul bagian terpotong.

## EKA-SCR-024 · Masukkan Alamat

Sumber · [Screenshot_2026-12-08-14-57-28-912_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-57-28-912_com.ekahospital.patientportal.jpg)  
Modul · Data pasien pra-kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Memilih alamat atau menempuh jalur pengisian manual.
- **Titik masuk atau konteks.** Formulir 023 memiliki kolom Alamat di dua bagian. Bagian asal yang ditekan tidak dapat ditentukan. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Dialog pencarian berisi “Slipi”, tiga saran dengan rincian wilayah dan tautan Isi secara manual. Formulir dan Simpan terlihat di latar.
- **Aksi utama.** Cari lalu pilih alamat yang sesuai.
- **Aksi sekunder.** Isi secara manual atau tutup dialog.
- **Keadaan dan hasil.** Hasil pencarian terlihat. Teks “Alamat tidak ditemukan?” tampil bersama hasil, sehingga bukan bukti daftar kosong.
- **Catatan UX.** Rincian wilayah membantu membedakan hasil yang namanya mirip.

## EKA-SCR-025 · Informasi Janji Temu di atas form asuransi

Sumber · [Screenshot_2026-12-08-14-58-21-629_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-58-21-629_com.ekahospital.patientportal.jpg)  
Modul · Verifikasi asuransi

- **Tujuan pengguna · INFERRED · Medium.** Memeriksa janji yang berkaitan dengan dokumen asuransi.
- **Titik masuk atau konteks.** Form verifikasi yang sama terlihat di latar. Tautan Lihat tampak pada 026. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Dialog memuat nama pasien, dokter, rumah sakit dan rentang waktu untuk janji Permata Hijau. Di belakangnya tampak Form Verifikasi Asuransi dan Lihat.
- **Aksi utama.** Baca identitas janji.
- **Aksi sekunder.** Tutup dialog.
- **Keadaan dan hasil.** Dialog informasi terbuka. Rincian dokter, lokasi dan waktu cocok dengan 020.
- **Catatan UX.** Ringkasan memberi konteks sebelum mengunggah dokumen.

## EKA-SCR-026 · Form Verifikasi Asuransi

Sumber · [Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg)  
Modul · Verifikasi asuransi

- **Tujuan pengguna · INFERRED · Medium.** Menyiapkan berkas untuk verifikasi penjamin.
- **Titik masuk atau konteks.** 025 memperlihatkan form sebagai latar. Peralihan dari Simpan di 023 belum terlihat. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Informasi Janji Temu dengan Lihat, foto kartu asuransi depan dan kartu identitas bertanda bintang, opsi unggah dokumen pendukung, Format JPG/PNG/HEIC, status Akan Hadir dan Verifikasi Asuransi.
- **Aksi utama.** Unggah dua jenis berkas yang ditandai dan pilih Verifikasi Asuransi.
- **Aksi sekunder.** Buka Lihat, pilih dokumen pendukung, batalkan janji atau tutup.
- **Keadaan dan hasil.** Kontrol upload terlihat. Teks batas ukuran terpotong setelah angka 25.00. Satuan dan validasi belum terbukti.
- **Catatan UX.** Wajib dan opsional diberi penanda, tetapi batas unggahan sulit dipahami karena teks terpotong.

## EKA-SCR-027 · Pilih Dokumen Pendukung · pesan unggah

Sumber · [Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg)  
Modul · Verifikasi asuransi

- **Tujuan pengguna · INFERRED · Medium.** Memeriksa jenis berkas tambahan setelah ada umpan balik unggahan.
- **Titik masuk atau konteks.** Pilihan dokumen pendukung terlihat pada form 026. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Daftar opsi kartu asuransi belakang, surat rujukan dokter/form permintaan konsultasi, surat pengantar laboratorium, radiologi dan fisioterapi. Pesan Dokumen Berhasil Diunggah tampak di latar.
- **Aksi utama.** Pilih salah satu jenis dokumen pendukung.
- **Aksi sekunder.** Form di latar juga memuat Verifikasi Asuransi. Interaksi saat pilihan terbuka belum terlihat.
- **Keadaan dan hasil.** Pesan menyatakan unggahan berhasil. Berkas spesifik dan keputusan verifikasi belum terbukti.
- **Catatan UX.** Pesan keberhasilan dan daftar pilihan tampil bersamaan. Lama pesan tampil belum diketahui.

## EKA-SCR-028 · Pernyataan Pertanggungan Selisih Biaya

Sumber · [Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg)  
Modul · Verifikasi asuransi

- **Tujuan pengguna · INFERRED · Medium.** Meninjau pernyataan sebelum melanjutkan proses asuransi.
- **Titik masuk atau konteks.** Konteks asuransi cocok dengan 026–027. Pemicu persis dan identitas janji tidak ditampilkan. **NEEDS VALIDATION · Low** untuk jalur masuk.
- **Tampilan · OBSERVED · High.** Judul untuk pasien dengan jaminan non-pribadi, naskah tentang jaminan dan tanggungan biaya, persetujuan ketentuan asuransi serta Lanjutkan.
- **Aksi utama.** Tinjau naskah dan centang persetujuan.
- **Aksi sekunder.** Lanjutkan tampil di bawah naskah. Header memiliki kontrol tutup.
- **Keadaan dan hasil.** Kotak kosong dan Lanjutkan berwarna abu-abu. Status sesudah persetujuan belum terlihat.
- **Catatan UX.** Teks panjang mendahului persetujuan. Keterbacaan dan cara kembali ke isi perlu diuji.

## EKA-SCR-029 · Rekam Medis · Kunjungan

Sumber · [Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg)  
Modul · Rekam medis

- **Tujuan pengguna · INFERRED · Medium.** Memilih kategori informasi kunjungan untuk pasien aktif.
- **Titik masuk atau konteks.** Tab Rekam Medis ditandai aktif pada navigasi bawah. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Tab Rekam Medis aktif. Pemilih pasien dan empat baris dengan deskripsi yaitu Riwayat Kunjungan, Hasil Laboratorium, Hasil Radiologi dan Obat Anda.
- **Aksi utama.** Pilih salah satu dari empat kategori.
- **Aksi sekunder.** Pilih pasien, ikon lonceng atau tab lain.
- **Keadaan dan hasil.** Daftar kategori terlihat. Isi hasil pemeriksaan maupun obat belum terlihat.
- **Catatan UX.** Setiap label memiliki penjelasan singkat tentang informasi yang dapat dicari.

## EKA-SCR-030 · Riwayat Kunjungan · kosong

Sumber · [Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg)  
Modul · Rekam medis

- **Tujuan pengguna · INFERRED · Medium.** Memeriksa riwayat atau memulai permintaan janji saat riwayat kosong.
- **Titik masuk atau konteks.** Nama halaman sama dengan baris Riwayat Kunjungan pada 029. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Judul Riwayat Kunjungan, pemilih pasien, ilustrasi, pesan Belum Ada Kunjungan dan tombol Buat Janji Temu.
- **Aksi utama.** Buat Janji Temu pada keadaan kosong.
- **Aksi sekunder.** Pilih pasien atau kembali.
- **Keadaan dan hasil.** Belum Ada Kunjungan untuk profil yang ditampilkan. Detail kunjungan berisi data belum terlihat.
- **Catatan UX.** Tindakan berikutnya tampak bersama pesan kosong.

## EKA-SCR-031 · Akun Saya

Sumber · [Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg)  
Modul · Akun

- **Tujuan pengguna · INFERRED · Medium.** Menemukan pengaturan dan layanan yang berkaitan dengan akun.
- **Titik masuk atau konteks.** Tab Akun ditandai aktif pada navigasi bawah. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Langganan Access+ berstatus Belum Berlangganan. Menu Daftar Pasien, Transaksi, Pengingat Obat. Medical Check Up memuat Riwayat Rekomendasi. Akun & Keamanan memuat Metode Login, Masuk dengan Biometrik, Ajukan Penghapusan Akun.
- **Aksi utama.** Pilih baris menu sesuai kebutuhan.
- **Aksi sekunder.** Buka bagian langganan atau gunakan tab bawah.
- **Keadaan dan hasil.** Status langganan terlihat untuk akun contoh. Layar tujuan setiap baris belum terlihat.
- **Catatan UX.** Pengelompokan memisahkan menu umum, Medical Check Up dan pengaturan keamanan.

## EKA-SCR-032 · Titik Perjalanan Anda saat ini · Check-in

Sumber · [Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg)  
Modul · Pengelolaan janji dan kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Mengetahui langkah saat tiba di rumah sakit atau mengelola kehadiran.
- **Titik masuk atau konteks.** Janji cocok dengan 018 dan 019. Cara mencapai pemantauan ini belum diketahui. **NEEDS VALIDATION · Low** untuk jalur masuk.
- **Tampilan · OBSERVED · High.** Indikator Check-in, Poliklinik, Pembayaran, Obat. Check-in disorot. Last Updated, Refresh, rincian janji pribadi Bekasi, Lihat Map, instruksi mengambil antrian Admission saat tiba, status Akan Hadir dan Batalkan Janji Temu.
- **Aksi utama.** Baca instruksi Admission atau pilih Batalkan Janji Temu.
- **Aksi sekunder.** Refresh, Lihat Map atau tutup.
- **Keadaan dan hasil.** Status terkonfirmasi Akan Hadir. Tahap lain hanya label. Nomor antrean, penyelesaian check-in dan perpindahan tahap belum terlihat.
- **Catatan UX.** Langkah aktif memiliki penanda posisi, nomor dan warna. Instruksi lokasi ditempatkan di bawah detail janji.

## EKA-SCR-033 · Konfirmasi pembatalan janji temu

Sumber · [Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg)  
Modul · Pengelolaan janji dan kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Memastikan janji yang akan dibatalkan sudah benar.
- **Titik masuk atau konteks.** Pemantauan terlihat di latar dan memuat Batalkan Janji Temu pada 032. **OBSERVED · High** untuk latar atau tab yang terlihat. **INFERRED · Medium** untuk akses yang disarankan oleh label.
- **Tampilan · OBSERVED · High.** Panel peringatan menutupi tampilan Check-in. Nama dokter gigi, lokasi Bekasi, tanggal, pukul 15.30 dan tombol Kembali serta Batalkan ditampilkan.
- **Aksi utama.** Batalkan.
- **Aksi sekunder.** Kembali.
- **Keadaan dan hasil.** Permintaan konfirmasi terlihat. Efek pilihan Kembali belum terlihat.
- **Catatan UX.** Konfirmasi mengulang dokter, lokasi dan waktu sebelum tindakan pembatalan.

## EKA-SCR-034 · Janji Temu Anda Telah Dibatalkan

Sumber · [Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg)  
Modul · Pengelolaan janji dan kunjungan

- **Tujuan pengguna · INFERRED · Medium.** Mengetahui hasil permintaan pembatalan.
- **Titik masuk atau konteks.** Panel konfirmasi pada 033 menyebut janji yang sama. Ketukan Batalkan tidak terekam. **INFERRED · Medium** untuk hubungan antarlayar.
- **Tampilan · OBSERVED · High.** Panel hasil dan pesan singkat di atas tampilan Check-in menyatakan pembatalan berhasil. Dokter, lokasi Bekasi, tanggal dan jam sesuai dengan 033. Ada tombol Tutup.
- **Aksi utama.** Tutup.
- **Aksi sekunder.** Tidak tampak aksi sekunder pada panel.
- **Keadaan dan hasil.** Pembatalan dinyatakan berhasil di UI. Tampilan daftar janji setelah ditutup belum terlihat.
- **Catatan UX.** Hasil muncul pada panel yang dapat dibaca sampai ditutup dan juga pada pesan singkat.
