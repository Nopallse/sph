# Perjalanan pengguna EKA Hospital

Delapan perjalanan dapat direkonstruksi setidaknya sebagian. Setiap nomor di bawah merujuk pada sebuah tangkapan, bukan rekaman ketukan. Panah ⇢ menyatakan hubungan kandidat. Panah → hanya dipakai untuk urutan yang tertulis pada UI.

**OBSERVED · High** untuk teks dan keadaan UI yang terlihat. **INFERRED · Medium** untuk tujuan pengguna dan hubungan berdasarkan label atau konteks. **NEEDS VALIDATION · Low** untuk urutan tanpa bukti penghubung, hasil yang belum terlihat dan keputusan SPH. Untuk alternatif, kegagalan atau hasil yang disebut belum terlihat berlaku keterangan *Not observed in supplied references*.

| Perjalanan | Batas bukti | Diagram |
| --- | --- | --- |
| J01 · Masuk dan menghubungkan profil pasien | Form pengaitan profil | [J01 · Masuk dan menghubungkan profil](diagrams/flowchart/detail/j01-akses.md) |
| J02 · Mencari dokter dan membaca pilihan pemesanan | Hasil pencarian dan arahan telepon | [J02 · Mencari dokter dan membaca pilihan pemesanan](diagrams/flowchart/detail/j02-pencarian-dokter.md) |
| J03 · Memilih atau menambahkan pasien dari daftar janji | Form tambah pasien | [J03 · Memilih atau menambahkan pasien](diagrams/flowchart/detail/j03-pasien.md) |
| J04 · Memilih jadwal dan membuat janji konsultasi | Dua bukti berhasil dari contoh berbeda | [J04 · Memilih jadwal dan membuat janji](diagrams/flowchart/detail/j04-pemesanan.md) |
| J05 · Melihat, mengonfirmasi kehadiran dan membatalkan janji pribadi | Pembatalan berhasil untuk contoh Bekasi | [J05 · Mengelola kehadiran dan pembatalan](diagrams/flowchart/detail/j05-kelola-janji.md) |
| J06 · Mengonfirmasi kehadiran dan melengkapi identitas pra-kunjungan | Form identitas dan pencarian alamat | [J06 · Konfirmasi hadir dan data pasien pra-kunjungan](diagrams/flowchart/detail/j06-identitas.md) |
| J07 · Menyiapkan dokumen dan meninjau pernyataan asuransi | Unggahan berhasil, hasil verifikasi belum tersedia | [J07 · Menyiapkan dokumen asuransi](diagrams/flowchart/detail/j07-asuransi.md) |
| J08 · Memeriksa riwayat kunjungan dari Rekam Medis | Riwayat kosong untuk profil contoh | [J08 · Memeriksa riwayat kunjungan](diagrams/flowchart/detail/j08-riwayat.md) |

## J01 · Masuk dan menghubungkan profil pasien

**Aktor dan tujuan · INFERRED · Medium.** Pengunjung yang ingin mengakses fitur akun. Masuk dan mengaitkan identitas pasien.

**Prakondisi yang terlihat.** Beranda menampilkan ajakan Login Sekarang (001). Status akun di perangkat belum diketahui.

**Pemicu pada UI.** Login Sekarang pada Beranda (001).

**Langkah dan bukti · OBSERVED · High**

1. 001 memuat ajakan Login Sekarang di bagian atas Beranda. [001][s1].
2. 002 menawarkan email/nomor handphone dan Masuk Dengan Google. Layar juga memuat tautan ketentuan dan privasi. [002][s2].
3. 003 menampilkan form pengaitan profil, NIK opsional dan persetujuan pemrosesan data. Sebagian nilai sudah terisi. [003][s3].

**Hubungan antarlayar · INFERRED · Medium**, kecuali urutan tertulis atau celah yang ditandai. 001 ⇢ 002 didukung label login. Hubungan 002 dengan 003 lebih lemah karena metode yang dipakai dan layar setelah Masuk tidak diketahui.

**Pilihan dan percabangan.** Dua cara masuk terlihat. Hubungan tiap cara dengan formulir profil belum dapat dipastikan.

**Hasil dan batas perjalanan.** Batas terakhir adalah formulir pengaitan profil. Hasil autentikasi dan pengaitan profil belum terlihat.

**Alternatif dan error.** Dua opsi login terdokumentasi. Lupa sandi, OTP, penolakan persetujuan dan error belum terlihat.

**Bukti lanjutan · NEEDS VALIDATION · Low.** Rekam kedua metode masuk sampai kembali ke aplikasi dengan profil aktif. Pada kondisi apa formulir pengaitan diminta?

[J01 · Masuk dan menghubungkan profil](diagrams/flowchart/detail/j01-akses.md).

## J02 · Mencari dokter dan membaca pilihan pemesanan

**Aktor dan tujuan · INFERRED · Medium.** Pengguna yang mencari dokter atau spesialisasi. Menemukan dokter, memeriksa jadwal praktik dan mengetahui cara membuat janji.

**Prakondisi yang terlihat.** Beranda memuat pencarian dokter/spesialisasi, AI Search dan pencarian berdasarkan filter (001). Syarat login untuk mencari belum diketahui.

**Pemicu pada UI.** Kolom pencarian atau akses filter pada kartu Buat Janji Temu (001).

**Langkah dan bukti · OBSERVED · High**

1. 001 menampilkan beberapa akses pencarian. Pada 004, “dre” menghasilkan daftar Dokter Terkait. Pada 005, “kuli” menampilkan saran Kulit dan Kelamin. [001][s1], [004][s4], [005][s5].
2. 006 menampilkan filter Kulit dan Kelamin dengan 35 hasil. Kartu memuat rumah sakit, jadwal dan Buat Janji. [006][s6].
3. 007 dan 011 menunjukkan contoh pencarian lain, “drg”, dengan 88 hasil serta jadwal pada kartu. Versi kartu teratas berbeda pada gambar dokter. [007][s7], [011][s11].
4. 012 menunjukkan dialog Hubungi Call Center untuk seorang dokter onkologi radiasi di BSD, di atas daftar rekomendasi. [012][s12].

**Hubungan antarlayar · INFERRED · Medium**, kecuali urutan tertulis atau celah yang ditandai. 005 ⇢ 006 didukung nama spesialisasi yang sama. Ketiga kueri adalah contoh terpisah. Dokter pemicu 012 muncul pada latar rekomendasi, bukan pada kartu teratas 006/007.

**Pilihan dan percabangan.** Nama atau spesialisasi, filter, perluasan jadwal dan Buat Janji merupakan pilihan yang terlihat. Kriteria kapan pemesanan memakai telepon belum tersedia.

**Hasil dan batas perjalanan.** Hasil pencarian, jadwal dan arahan telepon terlihat. Janji melalui telepon belum terbukti.

**Alternatif dan error.** Dialog lewat telepon merupakan alternatif yang terlihat untuk contoh dokter tertentu. Hasil AI Search, suara, pencarian kosong dan panggilan tersambung belum terlihat.

**Bukti lanjutan · NEEDS VALIDATION · Low.** Rekam pemilihan saran nama dan kartu dokter sampai muncul pemesanan digital atau arahan telepon.

[J02 · Mencari dokter dan membaca pilihan pemesanan](diagrams/flowchart/detail/j02-pencarian-dokter.md).

## J03 · Memilih atau menambahkan pasien dari daftar janji

**Aktor dan tujuan · INFERRED · Medium.** Pengguna yang mengelola pasien pada tab Janji Temu. Memastikan pasien aktif atau menambahkan data pasien lain.

**Prakondisi yang terlihat.** 008 menampilkan pasien aktif pada tab Konsultasi Dokter dan belum ada konsultasi untuk konteks tersebut.

**Pemicu pada UI.** Pemilih pasien pada bagian atas daftar janji (008).

**Langkah dan bukti · OBSERVED · High**

1. 008 menampilkan konteks pasien, tab konsultasi dan aksi Buat Janji saat daftar kosong. [008][s8].
2. 009 menampilkan panel Pilih Pasien di atas daftar itu. Satu profil bertanda Dipilih dan ada aksi tambah. [009][s9].
3. 010 memuat nama, tanggal lahir, NIK, pernyataan persetujuan, tautan penjelasan dan Selanjutnya. [010][s10].

**Hubungan antarlayar · INFERRED · Medium**, kecuali urutan tertulis atau celah yang ditandai. 008 ⇢ 009 didukung latar yang sama. 009 ⇢ 010 didukung label tambah dan judul formulir.

**Pilihan dan percabangan.** Pertahankan pilihan, tutup panel atau tambah pasien. Pergantian ke pasien kedua belum ditunjukkan.

**Hasil dan batas perjalanan.** Form tambah pasien terlihat dalam keadaan kosong. Keberhasilan menambah pasien belum terlihat.

**Alternatif dan error.** Tersedia tautan penjelasan persetujuan. Error, duplikasi dan daftar setelah menambah belum terlihat.

**Bukti lanjutan · NEEDS VALIDATION · Low.** Rekam penambahan, pengecekan data dan cara mengetahui pasien mana yang aktif sesudahnya.

[J03 · Memilih atau menambahkan pasien](diagrams/flowchart/detail/j03-pasien.md).

## J04 · Memilih jadwal dan membuat janji konsultasi

**Aktor dan tujuan · INFERRED · Medium.** Pengguna yang memesan konsultasi untuk pasien terpilih. Memilih slot kemudian memeriksa bukti penjadwalan.

**Prakondisi yang terlihat.** Kartu dokter memiliki aksi Buat Janji. Bukti sebelum 013 belum menunjukkan kartu terpilih untuk dokter gigi pada contoh Bekasi.

**Pemicu pada UI.** Buat Janji pada kartu dokter merupakan akses kandidat. Rekonstruksi dua langkah dimulai di 013.

**Langkah dan bukti · OBSERVED · High**

1. Langkah 1 dari 2 memuat lokasi, kalender dan waktu. Ringkasan Bekasi menunjukkan 23 Desember 2026 pukul 15.00–16.00. [013][s13].
2. Langkah 2 dari 2 mengulang pilihan itu dan menampilkan pasien, status Dijawab pada bagian kondisi/gejala dan tipe pembayaran. Asuransi (Non-BPJS) tercentang. [014][s14].
3. Panel Konfirmasi Janji Temu memberi pilihan Periksa Lagi atau Konfirmasi. Di latar terlihat ringkasan waktu 15.00–16.00. [015][s15].
4. Satu layar hasil menyebut berhasil di Bekasi, pukul 15.30–16.00 dengan Bayar Mandiri. Satu hasil lain menyebut Asuransi di Permata Hijau pada 17 Desember, dengan instruksi melengkapi dokumen. [016][s16], [020][s20].

**Hubungan antarlayar · INFERRED · Medium**, kecuali urutan tertulis atau celah yang ditandai. 013 → 014 merupakan urutan langkah yang tertulis. Hubungan 014 ⇢ 015 didukung kesamaan form di latar. Pemberi referensi mengonfirmasi pada 8 Desember 2026 (High) bahwa 013–014 dan 016 berasal dari percobaan berbeda. Hasil untuk 015 belum diperlihatkan. 020 adalah contoh dokter dan fasilitas lain.

**Pilihan dan percabangan.** Pilih lokasi/tanggal/waktu, pasien dan tipe bayar. Panel terakhir memberi kesempatan memeriksa ulang. Proses pengisian Detail Pertanyaan belum tertangkap.

**Hasil dan batas perjalanan.** Dua bukti berhasil tersedia untuk contoh berbeda. Rangkaian lengkap dari pencarian hingga sukses untuk satu transaksi belum dapat ditetapkan.

**Alternatif dan error.** Bayar Mandiri dan Asuransi (Non-BPJS) terlihat sebagai pilihan. Tidak ada bukti pembayaran dana, klaim diterima atau slot gagal. 012 mendokumentasikan jalur telepon pada dokter lain (J02).

**Bukti lanjutan · NEEDS VALIDATION · Low.** Minta satu rekaman per percobaan dari slot sampai hasil. Untuk janji pribadi di 016, tangkap pemilihan waktu dan langkah konfirmasi yang mendahuluinya.

[J04 · Memilih jadwal dan membuat janji](diagrams/flowchart/detail/j04-pemesanan.md).

## J05 · Melihat, mengonfirmasi kehadiran dan membatalkan janji pribadi

**Aktor dan tujuan · INFERRED · Medium.** Pasien atau pengelola janji pribadi untuk kunjungan Bekasi. Menemukan janji, melihat instruksi kunjungan dan mengelola kehadiran atau pembatalan.

**Prakondisi yang terlihat.** 016 menunjukkan bukti berhasil, dengan dokter gigi, lokasi, tanggal dan jam mulai yang juga muncul di 017–019 serta 032–034.

**Pemicu pada UI.** Lihat Janji Temu di bukti berhasil, tab Janji Temu, atau Buka Hai Mobile pada kartu/rincian.

**Langkah dan bukti · OBSERVED · High**

1. 016 menawarkan Lihat Janji Temu. Pada 017, kartu Akan Datang menampilkan Buka Hai Mobile dan Tambah ke Kalender. 019 menyediakan kedua aksi itu serta Batalkan Janji Temu. [016][s16], [017][s17], [019][s19].
2. 018 menampilkan pertanyaan kehadiran untuk janji pribadi, dengan Ya, Saya Akan Hadir, pilihan batal dan arahan WhatsApp untuk ubah jadwal. [018][s18].
3. 032 menampilkan Akan Hadir, Check-in disorot, instruksi mengambil antrian Admission saat tiba, serta Batalkan Janji Temu. [032][s32].
4. 033 meminta konfirmasi pembatalan. 034 menyatakan janji yang cocok telah dibatalkan dan menyediakan Tutup. [033][s33], [034][s34].

**Hubungan antarlayar · INFERRED · Medium**, kecuali urutan tertulis atau celah yang ditandai. 017 ⇢ 019 didukung kecocokan kartu dan rincian. 017 atau 019 ⇢ 018 merupakan kandidat akses Hai Mobile. 018 ⇢ 032 memiliki konteks janji sama, dengan jeda dan tanpa bukti langkah perantara. 032 ⇢ 033 ⇢ 034 didukung latar, keputusan dan rincian janji yang konsisten.

**Pilihan dan percabangan.** Hadir atau batal di 018. Batal atau kembali di 033. Dokter, waktu dan lokasi diulang saat pembatalan.

**Hasil dan batas perjalanan.** Hasil pembatalan dinyatakan eksplisit di 034. Status Akan Hadir di 032 juga terlihat. Penyelesaian check-in, pembayaran dan pengambilan obat belum diperlihatkan.

**Alternatif dan error.** Tambah ke Kalender, Lihat Map, Refresh dan arahan WhatsApp terlihat. Hasil aksi-aksi tersebut, layar sesudah Tutup dan efek Kembali belum tersedia.

**Bukti lanjutan · NEEDS VALIDATION · Low.** Rekam Buka Hai Mobile dari daftar dan detail, perubahan sesudah konfirmasi hadir serta daftar janji setelah pembatalan.

[J05 · Mengelola kehadiran dan pembatalan](diagrams/flowchart/detail/j05-kelola-janji.md).

## J06 · Mengonfirmasi kehadiran dan melengkapi identitas pra-kunjungan

**Aktor dan tujuan · INFERRED · Medium.** Pengguna yang menyiapkan kunjungan dengan penjamin asuransi. Memahami instruksi setelah pemesanan dan melengkapi data pasien serta penanggung jawab.

**Prakondisi yang terlihat.** 020 menyatakan janji asuransi di Permata Hijau berhasil dibuat. 021 cocok pada dokter, lokasi, tanggal dan jam mulai. 022–024 tidak memperlihatkan rujukan janji lengkap.

**Pemicu pada UI.** 020 menampilkan Lengkapi Dokumen Sekarang dan teks pengalihan otomatis (2s). 021 menawarkan konfirmasi hadir.

**Langkah dan bukti · OBSERVED · High**

1. 020 menyebut batas dokumen maksimal satu hari sebelum janji. 021 memuat pilihan hadir/batal untuk contoh janji asuransi. [020][s20], [021][s21].
2. 022 menampilkan alasan permintaan data dan tombol Lengkapi Data. Identitas Pasien pada latar bertanda 10 PERLU DIISI. [022][s22].
3. 023 menunjukkan form tiga bagian dan hitungan 5, 6 serta 5 PERLU DIISI, data pasien sebagian sudah terisi dan status Akan Hadir. Ada opsi menyamakan data penanggung jawab. [023][s23].
4. 024 memperlihatkan pencarian alamat, saran wilayah dan Isi secara manual. Simpan terlihat pada form, sedangkan hasil simpan belum terlihat. [023][s23], [024][s24].

**Hubungan antarlayar · INFERRED · Medium**, kecuali urutan tertulis atau celah yang ditandai. 020 ⇢ 021 dan 021 ⇢ 022 adalah urutan kandidat. Latar 022 cocok dengan 023. 023 ⇢ 024 didukung adanya kolom alamat, tetapi bagian pasien atau penanggung jawab yang membukanya belum diketahui.

**Pilihan dan percabangan.** Hadir atau batal, isi data atau gunakan opsi foto KTP, samakan data penanggung jawab, cari alamat atau isi manual. Hasil otomatis maupun manual belum ditunjukkan.

**Hasil dan batas perjalanan.** Status Akan Hadir serta form sebagian terisi terlihat. Identitas tersimpan dan syarat lolos ke verifikasi asuransi belum terlihat.

**Alternatif dan error.** 024 memuat hasil untuk kueri Slipi sekaligus tautan manual. Pesan tersebut tidak membuktikan pencarian gagal. Batas waktu pada 020 adalah teks instruksi EKA.

**Bukti lanjutan · NEEDS VALIDATION · Low.** Rekam pengalihan, konfirmasi hadir, pengisian alamat dan hasil Simpan. Siapa yang masuk ke form ini dan apakah jalur pribadi juga memakainya?

[J06 · Konfirmasi hadir dan data pasien pra-kunjungan](diagrams/flowchart/detail/j06-identitas.md).

## J07 · Menyiapkan dokumen dan meninjau pernyataan asuransi

**Aktor dan tujuan · INFERRED · Medium.** Pengguna yang mempersiapkan penjamin asuransi untuk janji. Memeriksa konteks janji, mengunggah berkas dan membaca pernyataan biaya.

**Prakondisi yang terlihat.** 026 menampilkan Form Verifikasi Asuransi dan status Akan Hadir. 025 mengaitkan form dengan janji Permata Hijau yang cocok dengan 020. Syarat masuk dari 023 belum diketahui.

**Pemicu pada UI.** Tombol Lihat, Upload, pemilih dokumen pendukung dan Verifikasi Asuransi ada pada form 026.

**Langkah dan bukti · OBSERVED · High**

1. 026 menampilkan dua dokumen bertanda bintang (kartu asuransi depan dan identitas), bagian pendukung opsional dan aksi verifikasi. [026][s26].
2. 025 adalah dialog Informasi Janji Temu di atas form. Dokter, lokasi dan waktu cocok dengan bukti janji asuransi. [020][s20], [025][s25], [026][s26].
3. 027 menampilkan pesan Dokumen Berhasil Diunggah bersamaan dengan daftar jenis berkas pendukung. Jenis dokumen yang baru selesai diunggah tidak diketahui. [027][s27].
4. 028 menampilkan pernyataan selisih biaya bagi pasien jaminan non-pribadi, kotak persetujuan kosong dan Lanjutkan berwarna abu-abu. [028][s28].

**Hubungan antarlayar · INFERRED · Medium**, kecuali urutan tertulis atau celah yang ditandai. 026 ⇢ 025 adalah kemungkinan membuka Lihat. Urutan pengambilan gambar sebaliknya. 026 ⇢ 027 didukung kontrol pendukung yang sama. Hubungan ke 028 didukung konteks asuransi, tanpa bukti tombol mana yang membuka pernyataan.

**Pilihan dan percabangan.** Lihat detail, unggah berkas, pilih kategori tambahan atau tinjau pernyataan. Pemicu serta akibat persetujuan belum terbukti.

**Hasil dan batas perjalanan.** Ada bukti pesan unggah berhasil. Persetujuan pernyataan, penerimaan penjamin dan hasil verifikasi akhir belum terlihat.

**Alternatif dan error.** Opsi tambahan termasuk kartu belakang dan surat rujukan/pengantar. Penolakan berkas, batas unggah lengkap dan pemulihan kegagalan belum terlihat.

**Bukti lanjutan · NEEDS VALIDATION · Low.** Rekam dari unggah sampai hasil verifikasi, termasuk respons bila berkas ditolak atau perlu dilengkapi.

[J07 · Menyiapkan dokumen asuransi](diagrams/flowchart/detail/j07-asuransi.md).

## J08 · Memeriksa riwayat kunjungan dari Rekam Medis

**Aktor dan tujuan · INFERRED · Medium.** Pengguna yang memeriksa rekam medis bagi pasien terpilih. Menemukan riwayat kunjungan rawat jalan.

**Prakondisi yang terlihat.** 029 memperlihatkan tab Rekam Medis dan pasien aktif.

**Pemicu pada UI.** Baris Riwayat Kunjungan pada bagian Kunjungan.

**Langkah dan bukti · OBSERVED · High**

1. 029 menawarkan Riwayat Kunjungan, Hasil Laboratorium, Hasil Radiologi dan Obat Anda untuk konteks pasien di header. [029][s29].
2. 030 menampilkan judul Riwayat Kunjungan, pemilih pasien, keadaan Belum Ada Kunjungan dan Buat Janji Temu. [030][s30].

**Hubungan antarlayar · INFERRED · Medium**, kecuali urutan tertulis atau celah yang ditandai. 029 ⇢ 030 didukung kesamaan label menu dan judul layar.

**Pilihan dan percabangan.** Pilih kategori atau ganti pasien. Pada riwayat kosong tersedia Buat Janji Temu.

**Hasil dan batas perjalanan.** Keadaan riwayat kosong terlihat. Contoh riwayat berisi kunjungan belum tersedia.

**Alternatif dan error.** Tiga kategori lain tampak sebagai menu. Hasil pemeriksaan, isi obat, akses profil lain dan tujuan tombol dari keadaan kosong belum terlihat.

**Bukti lanjutan · NEEDS VALIDATION · Low.** Rekam tampilan dengan kunjungan yang sudah selesai dan akses ke dokumen untuk profil yang berhak.

[J08 · Memeriksa riwayat kunjungan](diagrams/flowchart/detail/j08-riwayat.md).

## Akses yang hanya tertangkap sebagai menu

Akun Saya (031), Hana AI (001/008), Medical Check Up (001/008), akses konten Beranda (001), Hasil Laboratorium, Hasil Radiologi dan Obat Anda (029) masuk [peta navigasi](diagrams/diagram/ia-01-navigasi.md). Bukti belum memperlihatkan rangkaian layar tujuan masing-masing.

## Sumber bukti

Nomor tiga digit merujuk pada ID stabil EKA-SCR. Setiap tautan membuka JPG asli.

- EKA-SCR-001 · [Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg)
- EKA-SCR-002 · [Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg)
- EKA-SCR-003 · [Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg)
- EKA-SCR-004 · [Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg)
- EKA-SCR-005 · [Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg)
- EKA-SCR-006 · [Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg)
- EKA-SCR-007 · [Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg)
- EKA-SCR-008 · [Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg)
- EKA-SCR-009 · [Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg)
- EKA-SCR-010 · [Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg)
- EKA-SCR-011 · [Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg)
- EKA-SCR-012 · [Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg)
- EKA-SCR-013 · [Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg)
- EKA-SCR-014 · [Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg)
- EKA-SCR-015 · [Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg)
- EKA-SCR-016 · [Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg)
- EKA-SCR-017 · [Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg)
- EKA-SCR-018 · [Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg)
- EKA-SCR-019 · [Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg)
- EKA-SCR-020 · [Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg)
- EKA-SCR-021 · [Screenshot_2026-12-08-14-54-07-788_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-07-788_com.ekahospital.patientportal.jpg)
- EKA-SCR-022 · [Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg)
- EKA-SCR-023 · [Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg)
- EKA-SCR-024 · [Screenshot_2026-12-08-14-57-28-912_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-57-28-912_com.ekahospital.patientportal.jpg)
- EKA-SCR-025 · [Screenshot_2026-12-08-14-58-21-629_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-58-21-629_com.ekahospital.patientportal.jpg)
- EKA-SCR-026 · [Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg)
- EKA-SCR-027 · [Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg)
- EKA-SCR-028 · [Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg)
- EKA-SCR-029 · [Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg)
- EKA-SCR-030 · [Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg)
- EKA-SCR-031 · [Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg)
- EKA-SCR-032 · [Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg)
- EKA-SCR-033 · [Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg)
- EKA-SCR-034 · [Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg)

[s1]: ../references/eka/Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg "EKA-SCR-001 · Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg"
[s2]: ../references/eka/Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg "EKA-SCR-002 · Screenshot_2026-12-08-14-45-29-256_com.ekahospital.patientportal.jpg"
[s3]: ../references/eka/Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg "EKA-SCR-003 · Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg"
[s4]: ../references/eka/Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg "EKA-SCR-004 · Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg"
[s5]: ../references/eka/Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg "EKA-SCR-005 · Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg"
[s6]: ../references/eka/Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg "EKA-SCR-006 · Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg"
[s7]: ../references/eka/Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg "EKA-SCR-007 · Screenshot_2026-12-08-14-48-52-568_com.ekahospital.patientportal.jpg"
[s8]: ../references/eka/Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg "EKA-SCR-008 · Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg"
[s9]: ../references/eka/Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg "EKA-SCR-009 · Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg"
[s10]: ../references/eka/Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg "EKA-SCR-010 · Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg"
[s11]: ../references/eka/Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg "EKA-SCR-011 · Screenshot_2026-12-08-14-49-47-602_com.ekahospital.patientportal.jpg"
[s12]: ../references/eka/Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg "EKA-SCR-012 · Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg"
[s13]: ../references/eka/Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg "EKA-SCR-013 · Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg"
[s14]: ../references/eka/Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg "EKA-SCR-014 · Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg"
[s15]: ../references/eka/Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg "EKA-SCR-015 · Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg"
[s16]: ../references/eka/Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg "EKA-SCR-016 · Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg"
[s17]: ../references/eka/Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg "EKA-SCR-017 · Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg"
[s18]: ../references/eka/Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg "EKA-SCR-018 · Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg"
[s19]: ../references/eka/Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg "EKA-SCR-019 · Screenshot_2026-12-08-14-52-48-080_com.ekahospital.patientportal.jpg"
[s20]: ../references/eka/Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg "EKA-SCR-020 · Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg"
[s21]: ../references/eka/Screenshot_2026-12-08-14-54-07-788_com.ekahospital.patientportal.jpg "EKA-SCR-021 · Screenshot_2026-12-08-14-54-07-788_com.ekahospital.patientportal.jpg"
[s22]: ../references/eka/Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg "EKA-SCR-022 · Screenshot_2026-12-08-14-54-13-219_com.ekahospital.patientportal.jpg"
[s23]: ../references/eka/Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg "EKA-SCR-023 · Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg"
[s24]: ../references/eka/Screenshot_2026-12-08-14-57-28-912_com.ekahospital.patientportal.jpg "EKA-SCR-024 · Screenshot_2026-12-08-14-57-28-912_com.ekahospital.patientportal.jpg"
[s25]: ../references/eka/Screenshot_2026-12-08-14-58-21-629_com.ekahospital.patientportal.jpg "EKA-SCR-025 · Screenshot_2026-12-08-14-58-21-629_com.ekahospital.patientportal.jpg"
[s26]: ../references/eka/Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg "EKA-SCR-026 · Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg"
[s27]: ../references/eka/Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg "EKA-SCR-027 · Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg"
[s28]: ../references/eka/Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg "EKA-SCR-028 · Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg"
[s29]: ../references/eka/Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg "EKA-SCR-029 · Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg"
[s30]: ../references/eka/Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg "EKA-SCR-030 · Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg"
[s31]: ../references/eka/Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg "EKA-SCR-031 · Screenshot_2026-12-08-15-05-14-287_com.ekahospital.patientportal.jpg"
[s32]: ../references/eka/Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg "EKA-SCR-032 · Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg"
[s33]: ../references/eka/Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg "EKA-SCR-033 · Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg"
[s34]: ../references/eka/Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg "EKA-SCR-034 · Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg"
