# Indeks diagram untuk presentasi

Flow Utama tersedia [dengan screenshot](../analysis/diagrams/flowchart/FLOW_UTAMA.md) dan [tanpa screenshot](../analysis/diagrams/flowchart/FLOW_UTAMA_TANPA_GAMBAR.md). Kedua versi mencakup 34 layar dengan urutan dan percabangan yang sama. [Semua diagram dalam satu file](../analysis/diagrams/DIAGRAM_LENGKAP.md) juga tersedia.

[SPH Mobile · Usulan alur utama pasien rawat jalan tanpa gambar](../analysis/diagrams/flowchart/sph/FLOW_UTAMA_TANPA_GAMBAR.md) mencakup pencarian jadwal, usulan booking dan tindak lanjut janji.

| Sumber Mermaid | Tujuan | Bukti JPG | Slide |
| --- | --- | --- | --- |
| [Flow Utama](../analysis/diagrams/flowchart/FLOW_UTAMA.md) | Alur dari Beranda ke konfirmasi, lalu contoh hasil dan tindak lanjut. | [001][s1], [013][s13], [014][s14], [015][s15], [016][s16], [020][s20], [034][s34] | 5–7 |
| [IA-01 · Navigasi utama](../analysis/diagrams/diagram/ia-01-navigasi.md) | Peta lima tab yang terlihat di bagian bawah aplikasi. | [001][s1], [008][s8], [017][s17], [029][s29], [031][s31] | 3 |
| [IA-02 · Isi Beranda](../analysis/diagrams/diagram/ia-02-beranda.md) | Peta akses layanan pada satu tangkapan Beranda panjang. | [001][s1] | 3 |
| [IA-03 · Isi Rekam Medis dan Akun](../analysis/diagrams/diagram/ia-03-rekam-medis-akun.md) | Peta menu untuk dua area pribadi yang isi halamannya tertangkap. | [029][s29], [030][s30], [031][s31] | 3 |
| [J01 · Masuk dan menghubungkan profil](../analysis/diagrams/flowchart/detail/j01-akses.md) | Akses yang terlihat sebelum profil terhubung. | [001][s1], [002][s2], [003][s3] | 4 |
| [J02 · Mencari dokter dan membaca pilihan pemesanan](../analysis/diagrams/flowchart/detail/j02-pencarian-dokter.md) | Contoh saran, daftar hasil dan pemesanan lewat telepon. | [001][s1], [004][s4], [005][s5], [006][s6], [007][s7], [011][s11], [012][s12] | 4 |
| [J03 · Memilih atau menambahkan pasien](../analysis/diagrams/flowchart/detail/j03-pasien.md) | Pilihan pasien dari daftar konsultasi kosong. | [008][s8], [009][s9], [010][s10] | 4 |
| [J04 · Memilih jadwal dan membuat janji](../analysis/diagrams/flowchart/detail/j04-pemesanan.md) | Pilihan jadwal, pasien, penjamin dan konfirmasi akhir. | [006][s6], [007][s7], [011][s11], [013][s13], [014][s14], [015][s15], [016][s16], [020][s20] | 5 |
| [J05 · Mengelola kehadiran dan pembatalan](../analysis/diagrams/flowchart/detail/j05-kelola-janji.md) | Titik akses dan hasil untuk contoh janji pribadi di Bekasi. | [016][s16], [017][s17], [018][s18], [019][s19], [032][s32], [033][s33], [034][s34] | 6 |
| [J06 · Konfirmasi hadir dan data pasien pra-kunjungan](../analysis/diagrams/flowchart/detail/j06-identitas.md) | Rangkaian kandidat dari janji asuransi menuju form identitas dan alamat. | [020][s20], [021][s21], [022][s22], [023][s23], [024][s24] | 7 |
| [J07 · Menyiapkan dokumen asuransi](../analysis/diagrams/flowchart/detail/j07-asuransi.md) | Dokumen wajib, dokumen opsional dan pernyataan biaya. | [020][s20], [025][s25], [026][s26], [027][s27], [028][s28] | 7 |
| [J08 · Memeriksa riwayat kunjungan](../analysis/diagrams/flowchart/detail/j08-riwayat.md) | Cabang Rekam Medis yang memiliki bukti tujuan. | [029][s29], [030][s30] | 8 |
| [SEQ-01 · Interaksi pasien dan aplikasi saat membatalkan](../analysis/diagrams/sequence/seq-01-pembatalan.md) | Urutan pesan pada antarmuka pembatalan yang memiliki pemicu, konfirmasi dan hasil. | [032][s32], [033][s33], [034][s34] | 6 |

**Pembacaan.** OBSERVED · High berarti label atau keadaan layar terlihat. INFERRED · Medium berarti hubungan masuk akal berdasarkan konteks. NEEDS VALIDATION · Low berarti perlu bukti penghubung atau konfirmasi. Sequence diagram menampilkan pasien dan aplikasi saat pembatalan. Integrasi eksternal belum teridentifikasi.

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
