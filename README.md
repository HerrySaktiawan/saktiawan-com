# saktiawan.com

Buku catatan Herry Saktiawan. Astro (statis) + Markdown, dihosting di Cloudflare Pages.

## Menambah halaman

Satu halaman = satu berkas `.md` di `src/content/<koleksi>/`.
Koleksi: `elektronika`, `it`, `bisnis`, `puisi`, `dongeng`.

Bidang di bagian atas berkas:

    ---
    title: Judul
    summary: Satu-dua kalimat (boleh kosong untuk puisi)
    date: 2026-10-21
    tags: [pcb, esp32]
    ditulis: SMA          # opsional, untuk karya lama
    status: jalan         # opsional: ide | jalan | selesai | mangkrak
    ---

- Puisi: tiap baris dipertahankan. Pisahkan bait dengan satu baris kosong.
- Dongeng: huruf pertama paragraf pembuka tampil besar. Bab pakai `## Judul bab`.
- `placeholder: true` menandai halaman contoh (tidak diindeks, tidak masuk RSS).
- `hidden: true` menyembunyikan halaman dari build produksi.
- Hapus semua berkas `contoh-*.md` kalau sudah punya isi asli.

Koleksi baru: tambah di `src/content.config.ts` dan `src/lib/koleksi.ts`, lalu buat foldernya
dan tambahkan warnanya (`.k-namakoleksi`) di `src/styles/global.css`.

## Perintah

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # hasil di dist/

## Deploy

Cloudflare Pages terhubung ke repo GitHub, tiap push ke `main` otomatis rilis.
Build command `npm run build`, output `dist`, variabel `NODE_VERSION` = `22`.
