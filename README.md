# saktiawan.com

Arsip engineering personal. Astro (statis) + Markdown/MDX, dihosting di Cloudflare Pages.

## Menambah isi

Satu entri = satu berkas `.md` di `src/content/<koleksi>/`.
Koleksi: `proyek`, `tulisan`, `catatan`, `jejak`. Bidang wajib: `title`, `summary`, `date`, `nomor`.
Beri `placeholder: true` untuk isi contoh (halaman tidak diindeks dan tidak masuk RSS),
atau `hidden: true` untuk menyembunyikan entri dari build produksi.

Koleksi baru: tambah di `src/content.config.ts` dan `src/lib/koleksi.ts`, lalu buat foldernya.

## Perintah

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # hasil di dist/

## Deploy ke Cloudflare Pages

Lewat Git (disarankan, tiap push ke `main` otomatis rilis):

1. Push repo ini ke GitHub.
2. Cloudflare dashboard, Workers & Pages, Create, Pages, Connect to Git.
3. Build command `npm run build`, output directory `dist`.
4. Environment variable: `NODE_VERSION` = `22`.
5. Setelah deploy pertama: Custom domains, tambahkan `saktiawan.com` (dan `www`).

Lewat CLI (direct upload):

    npx wrangler login
    npm run deploy
