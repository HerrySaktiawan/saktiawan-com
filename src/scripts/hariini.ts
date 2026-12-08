// "Hari ini": tangkap cepat, maksimal 3 fokus, timer. Data ditulis ke localStorage dulu
// (layar tidak pernah menunggu jaringan), lalu disinkronkan ke /api/sync kalau token sudah diisi.

type Status = 'inbox' | 'hari' | 'selesai';
interface Butir {
  id: string;
  teks: string;
  st: Status;
  sel?: number; // kapan diselesaikan
  upd: number;
  del: 0 | 1;
  kotor: 0 | 1; // belum terkirim ke server
}
interface Simpanan {
  butir: Record<string, Butir>;
  since: number;
  token: string;
}
interface Timer {
  id: string;
  akhir: number;
  durasi: number;
}

const KUNCI = 'hariini:v1';
const KUNCI_TIMER = 'hariini:timer';
const MAKS_HARI = 3;

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

function baca<T>(kunci: string, awal: T): T {
  try {
    const s = localStorage.getItem(kunci);
    return s ? JSON.parse(s) : awal;
  } catch {
    return awal;
  }
}
function tulis(kunci: string, nilai: unknown) {
  try {
    localStorage.setItem(kunci, JSON.stringify(nilai));
  } catch {
    /* penyimpanan penuh atau diblokir: tetap jalan di memori */
  }
}

const simpanan: Simpanan = { butir: {}, since: 0, token: '', ...baca<Partial<Simpanan>>(KUNCI, {}) };
const simpan = () => tulis(KUNCI, simpanan);

const awalHari = (t = Date.now()) => new Date(t).setHours(0, 0, 0, 0);
const aktif = () => Object.values(simpanan.butir).filter((b) => !b.del);
const acak = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function ubah(b: Butir, bagian: Partial<Butir>) {
  Object.assign(b, bagian, { upd: Date.now(), kotor: 1 });
  simpan();
  render();
  jadwalSync();
}

function tambah(teks: string, st: Status = 'inbox') {
  const t = teks.trim().slice(0, 300);
  if (!t) return;
  const id = acak();
  simpanan.butir[id] = { id, teks: t, st, upd: Date.now(), del: 0, kotor: 1 };
  simpan();
  render();
  jadwalSync();
}

// ---------- Tampilan ----------

function tombol(label: string, aksi: () => void, kelas = '', aria?: string) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `hi-tombol ${kelas}`.trim();
  el.textContent = label;
  if (aria) el.setAttribute('aria-label', aria);
  el.addEventListener('click', aksi);
  return el;
}

function baris(b: Butir, aksi: HTMLElement[]) {
  const li = document.createElement('li');
  li.className = 'hi-baris';
  const teks = document.createElement('span');
  teks.className = 'hi-teks';
  teks.textContent = b.teks;
  const kotak = document.createElement('span');
  kotak.className = 'hi-aksi';
  kotak.append(...aksi);
  li.append(teks, kotak);
  return li;
}

function render() {
  const semua = aktif();
  const urut = (a: Butir, b: Butir) => a.upd - b.upd;
  const hari = semua.filter((b) => b.st === 'hari').sort(urut);
  const inbox = semua.filter((b) => b.st === 'inbox').sort((a, b) => b.upd - a.upd);
  const mulaiHari = awalHari();
  const selesai = semua
    .filter((b) => b.st === 'selesai' && (b.sel ?? 0) >= mulaiHari)
    .sort((a, b) => (b.sel ?? 0) - (a.sel ?? 0));

  $('hi-hitung').textContent = `${hari.length}/${MAKS_HARI}`;
  $('hi-hari-kosong').hidden = hari.length > 0;
  $('hi-hari').replaceChildren(
    ...hari.map((b) =>
      baris(b, [
        tombol('Mulai', () => mulaiTimer(b), 'hi-utama', `Mulai fokus: ${b.teks}`),
        tombol('Selesai', () => ubah(b, { st: 'selesai', sel: Date.now() }), '', `Tandai selesai: ${b.teks}`),
        tombol('Kembali', () => ubah(b, { st: 'inbox' }), 'hi-pelan', `Kembalikan ke inbox: ${b.teks}`),
      ]),
    ),
  );

  const penuh = hari.length >= MAKS_HARI;
  $('hi-inbox-kosong').hidden = inbox.length > 0;
  $('hi-inbox').replaceChildren(
    ...inbox.map((b) => {
      const pilih = tombol('Ke hari ini', () => ubah(b, { st: 'hari' }), '', `Jadikan fokus hari ini: ${b.teks}`);
      pilih.disabled = penuh;
      if (penuh) pilih.title = 'Fokus hari ini sudah 3. Selesaikan atau kembalikan satu dulu.';
      return baris(b, [pilih, tombol('Hapus', () => ubah(b, { del: 1 }), 'hi-pelan', `Hapus: ${b.teks}`)]);
    }),
  );

  $('hi-selesai-judul').textContent = selesai.length
    ? `Sudah selesai hari ini: ${selesai.length}`
    : 'Belum ada yang selesai hari ini, tidak apa-apa';
  $('hi-selesai').replaceChildren(
    ...selesai.map((b) =>
      baris(b, [tombol('Batal', () => ubah(b, { st: 'hari', sel: undefined }), 'hi-pelan', `Batalkan selesai: ${b.teks}`)]),
    ),
  );
}

// ---------- Timer ----------

const dialog = $<HTMLDialogElement>('hi-timer');
let timer: Timer | null = baca<Timer | null>(KUNCI_TIMER, null);
let denyut = 0;
const judulAsli = document.title;

const mmss = (ms: number) => {
  const d = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(d / 60)).padStart(2, '0')}:${String(d % 60).padStart(2, '0')}`;
};

function bunyi() {
  try {
    const Ctx = window.AudioContext ?? (window as any).webkitAudioContext;
    const ctx = new Ctx();
    [0, 0.25, 0.5].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.value = 0.15;
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.15);
    });
  } catch {
    /* tanpa suara tidak apa-apa */
  }
  navigator.vibrate?.([200, 100, 200]);
}

function tampilTimer() {
  if (!timer) return;
  const sisa = timer.akhir - Date.now();
  const butir = simpanan.butir[timer.id];
  $('hi-timer-tugas').textContent = butir?.teks ?? '';
  if (sisa <= 0) {
    $('hi-timer-waktu').textContent = '00:00';
    $('hi-timer-info').textContent = 'Waktu habis. Mau lanjut atau sudah cukup?';
    document.title = 'Waktu habis | saktiawan.com';
    if (denyut) {
      clearInterval(denyut);
      denyut = 0;
      bunyi();
    }
    return;
  }
  $('hi-timer-waktu').textContent = mmss(sisa);
  $('hi-timer-info').textContent = 'Satu hal ini saja. Pikiran lain: tulis di bawah, nanti diurus.';
  document.title = `${mmss(sisa)} · ${butir?.teks ?? ''}`;
}

function bukaTimer() {
  if (!timer) return;
  if (!dialog.open) dialog.showModal();
  tampilTimer();
  if (!denyut && timer.akhir > Date.now()) denyut = window.setInterval(tampilTimer, 500);
}

function tutupTimer() {
  clearInterval(denyut);
  denyut = 0;
  timer = null;
  try {
    localStorage.removeItem(KUNCI_TIMER);
  } catch {
    /* abaikan */
  }
  document.title = judulAsli;
  $('hi-timer-catat').textContent = '';
  if (dialog.open) dialog.close();
}

function mulaiTimer(b: Butir) {
  const menit = Number($<HTMLSelectElement>('hi-durasi').value);
  timer = { id: b.id, akhir: Date.now() + menit * 60_000, durasi: menit };
  tulis(KUNCI_TIMER, timer);
  bukaTimer();
}

$('hi-timer-selesai').addEventListener('click', () => {
  const b = timer && simpanan.butir[timer.id];
  tutupTimer();
  if (b) ubah(b, { st: 'selesai', sel: Date.now() });
});
$('hi-timer-tambah').addEventListener('click', () => {
  if (!timer) return;
  timer.akhir = Math.max(timer.akhir, Date.now()) + 5 * 60_000;
  tulis(KUNCI_TIMER, timer);
  bukaTimer();
});
$('hi-timer-berhenti').addEventListener('click', tutupTimer);
dialog.addEventListener('cancel', (e) => {
  e.preventDefault();
  tutupTimer();
});
$<HTMLFormElement>('hi-timer-pikiran-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const kolom = $<HTMLInputElement>('hi-timer-pikiran');
  if (!kolom.value.trim()) return;
  tambah(kolom.value);
  kolom.value = '';
  $('hi-timer-catat').textContent = 'Dicatat di inbox. Balik ke tugas.';
});

// ---------- Sinkron ----------

const statusEl = $('hi-status');
let sedangSync = false;
let tunda = 0;

function pesan(teks: string) {
  statusEl.textContent = teks;
}

function jadwalSync() {
  if (!simpanan.token) return;
  clearTimeout(tunda);
  tunda = window.setTimeout(sinkron, 1500);
}

async function sinkron() {
  if (!simpanan.token || sedangSync) return;
  sedangSync = true;
  try {
    for (let putaran = 0; putaran < 10; putaran++) {
      const kirim = Object.values(simpanan.butir).filter((b) => b.kotor);
      const r = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${simpanan.token}` },
        body: JSON.stringify({
          since: simpanan.since,
          items: kirim.slice(0, 200).map((b) => ({
            id: b.id,
            data: JSON.stringify({ teks: b.teks, st: b.st, sel: b.sel }),
            upd: b.upd,
            del: b.del,
          })),
        }),
      });
      if (r.status === 401) throw new Error('Token salah. Data tetap aman di perangkat ini.');
      if (!r.ok) throw new Error('Server belum bisa dihubungi. Data tetap aman di perangkat ini.');
      const { kursor, lagi, items } = (await r.json()) as {
        kursor: number;
        lagi: boolean;
        items: { id: string; data: string; upd: number; del: 0 | 1 }[];
      };
      // Butir yang diubah lagi selama request berjalan tetap kotor.
      kirim.slice(0, 200).forEach((b) => {
        const kini = simpanan.butir[b.id];
        if (kini && kini.upd === b.upd) kini.kotor = 0;
      });
      for (const it of items) {
        const lokal = simpanan.butir[it.id];
        if (lokal && lokal.upd >= it.upd) continue;
        try {
          const d = JSON.parse(it.data);
          simpanan.butir[it.id] = {
            id: it.id,
            teks: String(d.teks ?? '').slice(0, 300),
            st: ['inbox', 'hari', 'selesai'].includes(d.st) ? d.st : 'inbox',
            sel: typeof d.sel === 'number' ? d.sel : undefined,
            upd: it.upd,
            del: it.del,
            kotor: 0,
          };
        } catch {
          /* butir rusak dilewati */
        }
      }
      // Tanpa sisa, mundur 10 detik supaya tulisan perangkat lain yang telat masuk tetap terambil.
      simpanan.since = lagi ? kursor : Math.max(0, kursor - 10_000);
      simpan();
      render();
      if (!lagi && kirim.length <= 200) break;
    }
    pesan(`Tersinkron ${new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}.`);
  } catch (e) {
    pesan(e instanceof TypeError ? 'Sedang offline. Data tetap aman di perangkat ini.' : (e as Error).message);
  } finally {
    sedangSync = false;
  }
}

$<HTMLFormElement>('hi-token-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const kolom = $<HTMLInputElement>('hi-token');
  simpanan.token = kolom.value.trim();
  // Token baru: tarik semuanya dari awal dan kirim ulang semua butir yang ada.
  simpanan.since = 0;
  Object.values(simpanan.butir).forEach((b) => (b.kotor = 1));
  simpan();
  kolom.value = '';
  pesan(simpanan.token ? 'Menyinkronkan...' : 'Sinkron dimatikan. Data hanya di perangkat ini.');
  sinkron();
});

// ---------- Mulai ----------

$<HTMLFormElement>('hi-tangkap').addEventListener('submit', (e) => {
  e.preventDefault();
  const kolom = $<HTMLInputElement>('hi-teks');
  tambah(kolom.value);
  kolom.value = '';
  kolom.focus();
});

$('hi-tanggal').textContent = new Date().toLocaleDateString('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

render();
pesan(simpanan.token ? 'Menyinkronkan...' : 'Belum sinkron. Data hanya di perangkat ini.');
if (timer && simpanan.butir[timer.id]) bukaTimer();
else if (timer) tutupTimer();
sinkron();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    render();
    sinkron();
  }
});
setInterval(() => {
  if (!document.hidden) sinkron();
}, 30_000);
