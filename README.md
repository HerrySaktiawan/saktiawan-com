# saktiawan.com

Alat pribadi Herry (halaman "Hari ini") plus arsip tulisan lama di `/arsip`.
Astro (statis) + Markdown + satu Pages Function, dihosting di Cloudflare Pages.

## Hari ini (sinkron antar perangkat)

Halaman depan menyimpan data di localStorage dulu, lalu sinkron ke `/api/sync`
(`functions/api/sync.ts`, tabel D1 `butir`). Setup sekali di Cloudflare:

1. D1: buat database (mis. `saktiawan-hariini`), jalankan isi `migrations/0001_butir.sql` di konsol D1.
2. Pages > saktiawan-com > Settings > Bindings: tambah D1 dengan nama variabel `DB`.
3. Settings > Variables and secrets: tambah secret `TOKEN` (string acak panjang, mis. `openssl rand -hex 32`).
4. Redeploy, lalu di tiap perangkat buka Hari ini > Sinkron antar perangkat > tempel token.

Lokal: isi `.dev.vars` dengan `TOKEN=...`, lalu `npm run build` dan `npx wrangler pages dev dist --d1=DB`.

## Menambah halaman arsip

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
