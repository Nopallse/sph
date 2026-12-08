# SPH UX Research Agent — Starter Kit

Starter workspace untuk menganalisis screenshot dan screen recording aplikasi EKA Hospital, lalu memetakan flow tersebut ke aplikasi mobile Semen Padang Hospital.

## Quick start

1. Extract folder/ZIP ini ke direktori project.
2. Buka direktori tersebut di VS Code/Codex CLI.
3. Pastikan `AGENTS.md` berada di root project.
4. Masukkan screenshot EKA ke `references/eka/screenshots/`.
5. Masukkan screen recording walkthrough (jika ada) ke `references/eka/recordings/`.
6. Masukkan logo, brand guideline, dan dokumen kebutuhan SPH ke `references/sph/`.
7. Jalankan Codex dari root project dan minta:

   `Baca AGENTS.md. Inventarisasi seluruh referensi yang tersedia. Jangan membuat asumsi tentang flow yang tidak terlihat. Buat atau perbarui deliverables tahap inventory.`

## Folder structure

```text
sph-ux-research-agent/
├── AGENTS.md
├── README.md
├── references/
│   ├── eka/
│   │   ├── screenshots/
│   │   └── recordings/
│   └── sph/
├── analysis/
│   ├── diagrams/
│   ├── screens/
│   └── templates/
└── presentation/
```

## Suggested screenshot preparation

- Gunakan screenshot asli dari aplikasi EKA.
- Jangan crop bagian penting seperti header, tombol, bottom navigation, atau pesan validasi.
- Jika memungkinkan, gunakan nama berurutan, misalnya `01-splash.png`, `02-login.png`, `03-home.png`.
- Jika urutan belum diketahui, jangan dipaksakan; agent akan mencatat ketidakpastian.
- Sertakan screenshot untuk kondisi normal, error, empty, loading, dan success jika tersedia.
- Untuk memahami perpindahan halaman, screen recording jauh lebih membantu daripada screenshot terpisah.
- Samarkan data pribadi, nomor telepon, email, nomor rekam medis, dan informasi pasien sebelum memasukkan referensi.

## Important
Screenshot hanya menunjukkan tampilan yang terlihat. Screenshot tidak otomatis membuktikan aturan bisnis, proses backend, integrasi SIMRS, pembayaran, atau mekanisme antrean. Semua hal tersebut harus ditandai sebagai perlu validasi jika belum ada bukti.
