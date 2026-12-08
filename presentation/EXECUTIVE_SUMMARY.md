# Ringkasan untuk stakeholder SPH

**EKA menyediakan acuan paling jelas untuk pencarian dokter, pemesanan konsultasi dua langkah, dan pembatalan janji.** Tim dapat memakai bagian ini untuk mendiskusikan pengalaman pasien SPH. Keputusan paling penting adalah siapa yang menetapkan jadwal, bagaimana pasien dikenali, dan apa yang harus dilakukan pasien untuk tiap jenis penjamin. [Flow pemesanan](../analysis/diagrams/flowchart/detail/j04-pemesanan.md) · [Flow pembatalan](../analysis/diagrams/flowchart/detail/j05-kelola-janji.md).

## Dasar pembacaan

34 screenshot JPG EKA, delapan perjalanan parsial, tanpa rekaman atau dokumen operasional SPH. Sepuluh modul adalah pengelompokan analisis. Nama paket mengarah ke Android (**INFERRED · Medium**). Bukti khusus iOS masih diperlukan. [Inventaris 34 gambar](../analysis/SCREEN_INVENTORY.md).

## Yang terlihat pada pengalaman pasien

- **Mencari dokter dan membuat janji · OBSERVED · High.** Pengguna melihat saran dokter/spesialisasi dan jadwal praktik. Pada contoh Bekasi, langkah pertama memilih lokasi, tanggal dan waktu. Langkah kedua meninjau pasien, informasi gejala dan tipe bayar. Satu contoh dokter lain mengarahkan pemesanan melalui telepon. [004][s4], [005][s5], [006][s6], [012][s12], [013][s13], [014][s14], [015][s15].
- **Mengelola kunjungan · OBSERVED · High.** Kartu janji mendatang, konfirmasi hadir dan instruksi mengambil antrean Admission terlihat. Pembatalan memiliki panel pemeriksaan dan pesan berhasil. Perubahan ke tahap poliklinik, pembayaran atau obat belum diperlihatkan. [017][s17], [018][s18], [032][s32], [033][s33], [034][s34].
- **Menyiapkan asuransi · OBSERVED · High.** Satu bukti janji asuransi meminta dokumen. Form menampilkan kartu asuransi dan identitas, ada pesan unggah berhasil, dan ada naskah persetujuan selisih biaya. Hasil akhir penjamin masih belum terlihat. [020][s20], [025][s25], [026][s26], [027][s27], [028][s28].
- **Mengelola profil dan riwayat · OBSERVED · High.** Panel pemilih pasien dan form penambahan tersedia. Pada riwayat kunjungan, contoh pasien menunjukkan keadaan kosong. [008][s8], [009][s9], [010][s10], [029][s29], [030][s30].

Pemberi referensi mengonfirmasi bahwa langkah pemesanan 013–014 dan hasil bayar mandiri 016 berasal dari percobaan berbeda. Rekonstruksi mempertahankan batas tersebut. [013][s13], [014][s14], [016][s16].

## Keputusan rapat

**NEEDS VALIDATION · Low.** Minta pendaftaran dan poliklinik menyepakati arti slot, kapan janji tercatat dan bagaimana hadir/batal ditangani. Minta penjaminan menyepakati berkas dan hasil verifikasi. Minta rekam medis dan IT menetapkan hak akses serta sumber status kunjungan. Setelah itu, cocokkan keputusan dengan satu rekaman utuh per jenis penjamin serta bukti iOS. [Pemetaan EKA ke SPH](../analysis/EKA_TO_SPH_MAPPING.md) · [Daftar keputusan dan narasumber](OPEN_QUESTIONS.md).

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
