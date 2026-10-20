import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Skema yang sama dipakai semua koleksi supaya satu register bisa
// menampilkan seluruh entri. Koleksi baru cukup ditambahkan di bawah
// dan di src/lib/koleksi.ts.
const entri = z.object({
  title: z.string(),
  summary: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  // Nomor entri tetap (mis. PRJ-001). Dipakai sebagai identitas dokumen.
  nomor: z.string(),
  // Huruf revisi dokumen: A, B, C, ...
  revision: z.string().default('A'),
  status: z.enum(['draf', 'aktif', 'selesai', 'arsip']).default('draf'),
  tags: z.array(z.string()).default([]),
  // true = isi contoh/placeholder, belum fakta yang dikonfirmasi.
  placeholder: z.boolean().default(false),
  // Entri draf tidak ikut dibangun di produksi.
  hidden: z.boolean().default(false),
});

const buat = (base: string) =>
  defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base }),
    schema: entri,
  });

export const collections = {
  proyek: buat('./src/content/proyek'),
  tulisan: buat('./src/content/tulisan'),
  catatan: buat('./src/content/catatan'),
  jejak: buat('./src/content/jejak'),
};
