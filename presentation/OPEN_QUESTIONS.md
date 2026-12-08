# Keputusan yang perlu divalidasi bersama SPH

**NEEDS VALIDATION · Low.** Pertanyaan berikut memerlukan keputusan SPH. Kolom tim menyebut calon narasumber. Nomor JPG membuka contoh EKA yang melatarbelakangi pertanyaan.

| No. | Calon narasumber | Pertanyaan keputusan | Bukti atau keputusan yang dibawa | Perjalanan | Contoh EKA |
| --- | --- | --- | --- | --- | --- |
| 01 | Pendaftaran dan rekam medis | Bagaimana pasien baru, pasien lama dan anggota keluarga dikenali? Kapan persetujuan wakil harus diperiksa? | Contoh alur tiap tipe pasien, identitas yang dipakai dan pihak yang memeriksa. | J01, J03 | [002][s2], [003][s3], [009][s9], [010][s10] |
| 02 | Poliklinik dan koordinator dokter | Siapa memelihara nama spesialisasi, lokasi dan jadwal praktik? Dokter atau layanan mana yang harus dipesan lewat petugas? | Direktori dan contoh jadwal, pengecualian pemesanan serta kontak resmi. | J02 | [004][s4], [005][s5], [006][s6], [012][s12] |
| 03 | Pendaftaran, poliklinik dan IT | Apa arti rentang waktu yang dipilih, kapan slot ditetapkan, dan bagaimana kuota atau perubahan jadwal ditangani? | Contoh satu pemesanan utuh dari slot yang dipilih sampai waktu final pada bukti janji. | J04 | [013][s13], [014][s14], [015][s15], [016][s16] |
| 04 | Pendaftaran dan penjaminan | Kategori penjamin mana yang akan dilayani, pertanyaan apa yang diminta, dan pada tahap mana alurnya berbeda? | Alur pribadi, asuransi, perusahaan atau BPJS sesuai cakupan yang disetujui. | J04, J06, J07 | [014][s14], [016][s16], [020][s20], [021][s21] |
| 05 | Admission dan layanan pelanggan | Kapan pasien mengonfirmasi hadir, apa yang harus dilakukan saat tiba dan bagaimana ubah jadwal atau batal diproses? | SOP kedatangan, batas waktu, kanal resmi, penanganan slot dan bukti hasil bagi pasien. | J05 | [018][s18], [019][s19], [032][s32], [033][s33], [034][s34] |
| 06 | Pendaftaran dan pengelola data | Data pasien dan penanggung jawab mana yang wajib, kapan diminta, dan bolehkah data identitas digunakan ulang? | Form resmi berikut ketentuan pasien anak/wakil, akses data, tenggat dan pemilik persetujuan. | J06 | [020][s20], [022][s22], [023][s23], [024][s24] |
| 07 | Penjaminan, keuangan dan legal | Dokumen apa yang disyaratkan setiap penjamin? Siapa memeriksa dan bagaimana pasien mengetahui hasil atau memperbaiki berkas? | Matriks berkas, format/ukuran, contoh diterima/ditolak dan naskah persetujuan resmi SPH. | J07 | [025][s25], [026][s26], [027][s27], [028][s28] |
| 08 | IT dan pemilik layanan | Sistem mana yang berwenang mengubah janji dan tahap kunjungan? Bagaimana salah kirim, data terlambat atau pembatalan tercermin pada aplikasi? | Nama pemilik data, mekanisme pertukaran yang tersedia, contoh status dan waktu pembaruan. | J04, J05 | [016][s16], [017][s17], [032][s32], [034][s34] |
| 09 | Rekam medis, lab, radiologi dan farmasi | Data apa yang boleh dilihat pasien serta wakilnya, dan kapan hasil dapat diterbitkan? | Contoh riwayat berisi dan kosong, hasil yang disamarkan, aturan publikasi dan hak akses. | J08 | [029][s29], [030][s30] |
| 10 | Produk, Humas dan IT | Tab, kategori, kontak serta layanan tambahan mana yang masuk cakupan SPH? Adakah layanan MCU, pemantauan, AI atau langganan yang akan ditampilkan? | Daftar layanan yang disetujui, istilah, panduan merek, kontak resmi dan pemilik konten. | IA | [001][s1], [008][s8], [017][s17], [029][s29], [031][s31] |
| 11 | Tim mobile, layanan pasien dan QA | Apakah teks, pilihan pasien/tanggal, persetujuan dan pesan hasil dapat dipahami pada Android dan iOS, termasuk dengan teks besar atau pembaca layar? | Rekaman dari kedua platform dengan skenario yang sama dan catatan uji aksesibilitas. | Lintas perjalanan | [003][s3], [009][s9], [013][s13], [026][s26], [027][s27], [028][s28], [034][s34] |

## Bukti tambahan dari pemilik referensi EKA

- **Pemesanan.** Pemberi referensi telah memastikan bahwa 013–014 dan 016 adalah percobaan berbeda. Minta satu rekaman utuh untuk pribadi dan satu untuk asuransi, masing-masing dari pemilihan dokter sampai bukti akhir. [013][s13], [014][s14], [015][s15], [016][s16], [020][s20].
- **Administrasi.** Rekam dari konfirmasi hadir sampai Simpan, kemudian unggah, persetujuan dan hasil verifikasi. Gunakan data yang disamarkan. [021][s21], [022][s22], [023][s23], [026][s26], [027][s27], [028][s28].
- **Kunjungan.** Rekam akses Hai Mobile, daftar janji setelah dibatalkan dan contoh status sesudah Check-in jika tersedia. [017][s17], [018][s18], [019][s19], [032][s32], [033][s33], [034][s34].
- **Cakupan perangkat.** Tambahkan tangkapan iOS yang teridentifikasi dan contoh keadaan gagal/pemulihan untuk perjalanan yang akan dibawa ke SPH.

[Sumber dan nama file lengkap](../analysis/SCREEN_INVENTORY.md).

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
