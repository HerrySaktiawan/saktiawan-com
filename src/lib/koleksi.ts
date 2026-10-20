import { getCollection, type CollectionEntry } from 'astro:content';

export const KOLEKSI = {
  proyek: {
    label: 'Proyek',
    kode: 'PRJ',
    deskripsi:
      'Sistem dan produk yang dikerjakan: elektronika, PCB, perangkat lunak, infrastruktur.',
  },
  tulisan: {
    label: 'Tulisan',
    kode: 'TLS',
    deskripsi: 'Artikel, tutorial, dan analisis teknis yang sudah disusun rapi.',
  },
  catatan: {
    label: 'Catatan',
    kode: 'CTN',
    deskripsi: 'Eksperimen singkat, hasil pengukuran, dan temuan di meja kerja.',
  },
  jejak: {
    label: 'Jejak',
    kode: 'JJK',
    deskripsi:
      'Keputusan, kegagalan, dan proses membangun usaha dan produk dari waktu ke waktu.',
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

export const urlEntri = (e: Entri) => `/${e.koleksi}/${e.id}`;

const bulan = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];
export const tanggalPendek = (d: Date) =>
  `${String(d.getUTCDate()).padStart(2, '0')} ${bulan[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
export const tanggalISO = (d: Date) => d.toISOString().slice(0, 10);

export const STATUS_LABEL = {
  draf: 'Draf',
  aktif: 'Aktif',
  selesai: 'Selesai',
  arsip: 'Arsip',
} as const;
