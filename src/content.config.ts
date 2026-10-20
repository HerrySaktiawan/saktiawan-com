import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Satu skema untuk semua koleksi, jadi halaman depan bisa menampilkan
// semuanya bercampur. Koleksi baru: tambahkan di sini dan di src/lib/koleksi.ts.
const halaman = z.object({
  title: z.string(),
  // Satu-dua kalimat. Untuk puisi boleh dikosongkan, nanti diambil dari baitnya.
  summary: z.string().default(''),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  // Untuk karya lama: kapan kira-kira ditulis, mis. "2012" atau "SMA".
  ditulis: z.string().optional(),
  // Untuk proyek: sampai mana.
  status: z.enum(['ide', 'jalan', 'selesai', 'mangkrak']).optional(),
  // true = isi contoh, belum konten asli.
  placeholder: z.boolean().default(false),
  // Sembunyikan dari build produksi.
  hidden: z.boolean().default(false),
});

const buat = (base: string) =>
  defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base }),
    schema: halaman,
  });

export const collections = {
  elektronika: buat('./src/content/elektronika'),
  it: buat('./src/content/it'),
  bisnis: buat('./src/content/bisnis'),
  puisi: buat('./src/content/puisi'),
  dongeng: buat('./src/content/dongeng'),
};
