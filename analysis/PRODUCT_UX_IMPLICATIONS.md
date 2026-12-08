# Implikasi produk dan UX untuk SPH

Prioritas diskusi adalah keputusan yang mengubah perjalanan pasien. Setiap baris berangkat dari bukti EKA. Interpretasi manfaat atau kendala berstatus **INFERRED · Medium**. Semua adaptasi dan penanggung jawab SPH berstatus **NEEDS VALIDATION · Low**.

## Pola yang dapat dipakai sebagai acuan

| Pola EKA · OBSERVED · High | Implikasi untuk SPH | Bukti |
| --- | --- | --- |
| Saran nama dan spesialisasi serta chip filter aktif | Saat menilai direktori SPH, uji apakah pasien bisa berpindah dari istilah sehari-hari ke poli yang sesuai. | [004][s4], [005][s5], [006][s6] |
| Pemilih pasien di atas daftar dan tanda Dipilih pada panel | Uji apakah pengguna tahu untuk siapa janji dibuat, terutama jika mewakili keluarga. | [008][s8], [009][s9], [014][s14], [017][s17] |
| Nomor langkah, ringkasan dokter/lokasi/waktu dan kesempatan Periksa Lagi | Gunakan struktur ini sebagai acuan uji pemahaman sebelum pasien mengonfirmasi. | [013][s13], [014][s14], [015][s15] |
| Pesan hasil kembali menyebut dokter dan waktu. Konfirmasi pembatalan mengulang keduanya. | Uji apakah pasien dapat mengenali janji yang baru dibuat atau dibatalkan. | [016][s16], [020][s20], [033][s33], [034][s34] |
| Keadaan kosong memberi tindakan Buat Janji / Buat Janji Temu | Uji apakah pasien membedakan daftar janji mendatang dan riwayat kunjungan. | [008][s8], [030][s30] |

## Konten yang perlu diganti

| Konten EKA · OBSERVED · High | Keputusan adaptasi SPH | Bukti |
| --- | --- | --- |
| Merek EKA, Emergency, pusat unggulan, nama cabang, telepon dan jam Appointment Center | Humas memeriksa pedoman merek, layanan yang tersedia, fasilitas, nomor dan jam yang boleh dipublikasikan. | [001][s1], [012][s12] |
| Nama spesialisasi, jadwal, metode bayar dan arahan perubahan jadwal lewat WhatsApp | Poliklinik dan pendaftaran menyepakati istilah, kanal dan kepemilikan jadwal. | [006][s6], [013][s13], [014][s14], [018][s18] |
| Persetujuan pemilik data, instruksi identitas, tenggat dokumen dan naskah selisih biaya | Pendaftaran, penjaminan dan legal menentukan teks serta dokumen SPH yang sah untuk konteks pengguna. | [003][s3], [010][s10], [020][s20], [023][s23], [026][s26], [028][s28] |

## Hal yang perlu diuji pada Android dan iOS

| Bukti visual · OBSERVED · High | Risiko atau pertanyaan uji · INFERRED · Medium | Bukti |
| --- | --- | --- |
| Label Selengkapnya pecah, tombol tambah pasien terpotong, batas ukuran unggah tidak terbaca penuh. | Periksa label, ukuran font besar dan layar kecil. Dapatkah pengguna menyebut batas berkas beserta satuannya? | [001][s1], [009][s9], [026][s26] |
| Kalender membedakan tanggal, terdapat legenda ketersediaan dan ringkasan pilihan. | Uji pembesaran teks, pembaca layar dan cara membedakan tersedia, tidak tersedia, hari ini serta tanggal terpilih. | [013][s13] |
| Checkbox kosong disertai tombol abu-abu pada beberapa form. | Uji apakah pengguna dapat mengetahui apa yang kurang dan bagaimana menyelesaikannya. | [003][s3], [010][s10], [028][s28] |
| Pengalihan dengan hitung mundur, form identitas panjang dan naskah persetujuan panjang. | Uji waktu membaca, urutan fokus, pemahaman kolom wajib dan cara kembali ke bagian yang perlu diisi. | [020][s20], [023][s23], [028][s28] |
| Pesan unggah berhasil berdampingan dengan daftar opsi. Hasil batal tampil sebagai pesan dan panel. | Uji apakah pembaca layar mengumumkan status dan apakah pengguna tahu tindakan berikutnya. | [027][s27], [034][s34] |

## Keputusan operasional dan ketergantungan teknis

- **Pendaftaran dan Admission.** Tetapkan pencocokan pasien, hak perwakilan, syarat data, batas hadir/batal dan instruksi saat tiba. Bukti EKA [003][s3], [009][s9], [010][s10], [018][s18], [023][s23], [032][s32], [033][s33].
- **Poliklinik dan dokter.** Sepakati sumber jadwal, arti rentang kunjungan, kapasitas, perubahan jadwal dan kriteria pemesanan lewat petugas. Bukti EKA [006][s6], [012][s12], [013][s13], [016][s16].
- **Penjaminan dan keuangan.** Tetapkan jenis penjamin, berkas yang diterima, status setelah verifikasi serta tindak lanjut jika ditolak. Bukti EKA [014][s14], [020][s20], [026][s26], [027][s27], [028][s28].
- **IT dan pemilik data.** Identifikasi pemilik catatan pasien, slot, janji, tahap kunjungan dan hasil medis. Minta contoh perubahan status, kontrak pertukaran data bila ada, dan hak akses. Bukti EKA [017][s17], [023][s23], [029][s29], [030][s30], [032][s32], [034][s34].

Identifikasi API, pengelola penyimpanan dokumen, sumber data atau hasil uji teknologi bantu: *Not observed in supplied references*. [Pertanyaan keputusan dan bukti yang diminta](../presentation/OPEN_QUESTIONS.md).

## Sumber bukti

Nomor tiga digit merujuk pada ID stabil EKA-SCR. Setiap tautan membuka JPG asli.

- EKA-SCR-001 · [Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg)
- EKA-SCR-003 · [Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg)
- EKA-SCR-004 · [Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg)
- EKA-SCR-005 · [Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg)
- EKA-SCR-006 · [Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg)
- EKA-SCR-008 · [Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg)
- EKA-SCR-009 · [Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg)
- EKA-SCR-010 · [Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg)
- EKA-SCR-012 · [Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg)
- EKA-SCR-013 · [Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg)
- EKA-SCR-014 · [Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg)
- EKA-SCR-015 · [Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg)
- EKA-SCR-016 · [Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg)
- EKA-SCR-017 · [Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg)
- EKA-SCR-018 · [Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg)
- EKA-SCR-020 · [Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg)
- EKA-SCR-023 · [Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg)
- EKA-SCR-026 · [Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg)
- EKA-SCR-027 · [Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg)
- EKA-SCR-028 · [Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg)
- EKA-SCR-029 · [Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg)
- EKA-SCR-030 · [Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg)
- EKA-SCR-032 · [Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg)
- EKA-SCR-033 · [Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg)
- EKA-SCR-034 · [Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg](../references/eka/Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg)

[s1]: ../references/eka/Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg "EKA-SCR-001 · Screenshot_2026-12-08-14-45-08-183_com.ekahospital.patientportal.jpg"
[s3]: ../references/eka/Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg "EKA-SCR-003 · Screenshot_2026-12-08-14-47-13-485_com.ekahospital.patientportal.jpg"
[s4]: ../references/eka/Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg "EKA-SCR-004 · Screenshot_2026-12-08-14-48-24-944_com.ekahospital.patientportal.jpg"
[s5]: ../references/eka/Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg "EKA-SCR-005 · Screenshot_2026-12-08-14-48-29-780_com.ekahospital.patientportal.jpg"
[s6]: ../references/eka/Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg "EKA-SCR-006 · Screenshot_2026-12-08-14-48-39-044_com.ekahospital.patientportal.jpg"
[s8]: ../references/eka/Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg "EKA-SCR-008 · Screenshot_2026-12-08-14-49-04-971_com.ekahospital.patientportal.jpg"
[s9]: ../references/eka/Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg "EKA-SCR-009 · Screenshot_2026-12-08-14-49-09-348_com.ekahospital.patientportal.jpg"
[s10]: ../references/eka/Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg "EKA-SCR-010 · Screenshot_2026-12-08-14-49-12-129_com.ekahospital.patientportal.jpg"
[s12]: ../references/eka/Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg "EKA-SCR-012 · Screenshot_2026-12-08-14-50-05-904_com.ekahospital.patientportal.jpg"
[s13]: ../references/eka/Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg "EKA-SCR-013 · Screenshot_2026-12-08-14-50-38-300_com.ekahospital.patientportal.jpg"
[s14]: ../references/eka/Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg "EKA-SCR-014 · Screenshot_2026-12-08-14-51-29-849_com.ekahospital.patientportal.jpg"
[s15]: ../references/eka/Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg "EKA-SCR-015 · Screenshot_2026-12-08-14-51-51-741_com.ekahospital.patientportal.jpg"
[s16]: ../references/eka/Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg "EKA-SCR-016 · Screenshot_2026-12-08-14-52-18-614_com.ekahospital.patientportal.jpg"
[s17]: ../references/eka/Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg "EKA-SCR-017 · Screenshot_2026-12-08-14-52-24-776_com.ekahospital.patientportal.jpg"
[s18]: ../references/eka/Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg "EKA-SCR-018 · Screenshot_2026-12-08-14-52-31-915_com.ekahospital.patientportal.jpg"
[s20]: ../references/eka/Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg "EKA-SCR-020 · Screenshot_2026-12-08-14-54-02-686_com.ekahospital.patientportal.jpg"
[s23]: ../references/eka/Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg "EKA-SCR-023 · Screenshot_2026-12-08-14-54-55-666_com.ekahospital.patientportal.jpg"
[s26]: ../references/eka/Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg "EKA-SCR-026 · Screenshot_2026-12-08-14-58-23-581_com.ekahospital.patientportal.jpg"
[s27]: ../references/eka/Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg "EKA-SCR-027 · Screenshot_2026-12-08-15-00-06-757_com.ekahospital.patientportal.jpg"
[s28]: ../references/eka/Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg "EKA-SCR-028 · Screenshot_2026-12-08-15-00-18-360_com.ekahospital.patientportal.jpg"
[s29]: ../references/eka/Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg "EKA-SCR-029 · Screenshot_2026-12-08-15-04-52-709_com.ekahospital.patientportal.jpg"
[s30]: ../references/eka/Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg "EKA-SCR-030 · Screenshot_2026-12-08-15-04-57-324_com.ekahospital.patientportal.jpg"
[s32]: ../references/eka/Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg "EKA-SCR-032 · Screenshot_2026-12-08-15-06-42-108_com.ekahospital.patientportal.jpg"
[s33]: ../references/eka/Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg "EKA-SCR-033 · Screenshot_2026-12-08-15-07-38-660_com.ekahospital.patientportal.jpg"
[s34]: ../references/eka/Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg "EKA-SCR-034 · Screenshot_2026-12-08-15-07-41-559_com.ekahospital.patientportal.jpg"
