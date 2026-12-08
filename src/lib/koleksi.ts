import { getCollection, type CollectionEntry } from 'astro:content';

export const KOLEKSI = {
  elektronika: {
    label: 'Elektronika',
    deskripsi: 'Proyek PCB, rangkaian, dan alat-alat yang disolder sendiri.',
  },
  it: {
    label: 'IT',
    deskripsi: 'Kode, server, otomasi, dan hal-hal yang rusak lalu diperbaiki.',
  },
  bisnis: {
    label: 'Bisnis',
    deskripsi: 'Dagangan, hitung-hitungan, keputusan, dan salah langkah.',
  },
  puisi: {
    label: 'Puisi',
    deskripsi: 'Puisi-puisi yang ditulis waktu muda.',
  },
  dongeng: {
    label: 'Dongeng',
    deskripsi: 'Dongeng buatan sendiri, ditulis jauh sebelum situs ini ada.',
  },
} as const;

export type NamaKoleksi = keyof typeof KOLEKSI;
export const NAMA_KOLEKSI = Object.keys(KOLEKSI) as NamaKoleksi[];

export type Entri = CollectionEntry<NamaKoleksi> & { koleksi: NamaKoleksi };

const tampil = (e: { data: { hidden: boolean } }) =>
  import.meta.env.DEV || !e.data.hidden;

export async function ambilKoleksi(nama: NamaKoleksi): Promise<Entri[]> {
  const semua = await getCollection(nama, tampil);
  return semua
    .map((e) => ({ ...e, koleksi: nama }) as Entri)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function ambilSemua(): Promise<Entri[]> {
  const hasil = await Promise.all(NAMA_KOLEKSI.map(ambilKoleksi));
  return hasil.flat().sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const urlEntri = (e: Entri) => `/arsip/${e.koleksi}/${e.id}`;

const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export const tanggalPendek = (d: Date) =>
  `${d.getUTCDate()} ${bulan[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const tanggalISO = (d: Date) => d.toISOString().slice(0, 10);

export const STATUS_LABEL = {
  ide: 'masih ide',
  jalan: 'lagi jalan',
  selesai: 'selesai',
  mangkrak: 'mangkrak',
} as const;

// Cuplikan untuk kartu: ringkasan kalau ada, kalau tidak (puisi) baris pertama isinya.
export function cuplikan(e: Entri, maks = 140): string {
  if (e.data.summary) return e.data.summary;
  const isi = (e.body ?? '')
    .split('\n')
    .map((b) => b.trim())
    .filter((b) => b && !b.startsWith('#'))
    .slice(0, 4)
    .join(e.koleksi === 'puisi' ? '\n' : ' ');
  return isi.length > maks ? `${isi.slice(0, maks).trimEnd()}...` : isi;
}
