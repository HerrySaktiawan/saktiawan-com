// Sinkronisasi "Hari ini": klien kirim butir yang berubah, server membalas butir
// yang berubah sejak `since`. Tiap butir digabung per-id, yang `upd`-nya lebih baru menang.

interface D1Statement {
  bind(...nilai: unknown[]): D1Statement;
  all<T>(): Promise<{ results: T[] }>;
}
interface D1Database {
  prepare(sql: string): D1Statement;
  batch(stmts: D1Statement[]): Promise<unknown[]>;
}
interface Env {
  DB: D1Database;
  TOKEN?: string;
}

interface Butir {
  id: string;
  data: string;
  upd: number;
  del: number;
}

const MAKS_BUTIR = 200;
const MAKS_BODI = 256 * 1024;
const MAKS_DATA = 4000;
const MAKS_BALAS = 1000;

const jawab = (badan: unknown, status = 200) =>
  new Response(JSON.stringify(badan), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

// Bandingkan lewat hash SHA-256 supaya waktunya tidak bocor soal panjang/isi token.
async function samaToken(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const u = new Uint8Array(x);
  const v = new Uint8Array(y);
  let beda = 0;
  for (let i = 0; i < u.length; i++) beda |= u[i] ^ v[i];
  return beda === 0;
}

function butirValid(b: any): b is Butir {
  return (
    b &&
    typeof b.id === 'string' &&
    /^[\w-]{1,64}$/.test(b.id) &&
    typeof b.data === 'string' &&
    b.data.length <= MAKS_DATA &&
    Number.isFinite(b.upd) &&
    (b.del === 0 || b.del === 1)
  );
}

export const onRequest = async ({ request, env }: { request: Request; env: Env }) => {
  if (request.method !== 'POST') return jawab({ error: 'metode tidak didukung' }, 405);
  if (!env.TOKEN) return jawab({ error: 'TOKEN belum diatur di server' }, 500);

  const masuk = (request.headers.get('authorization') ?? '').replace(/^Bearer /, '');
  if (!(await samaToken(masuk, env.TOKEN))) return jawab({ error: 'tidak berwenang' }, 401);

  const teks = await request.text();
  if (teks.length > MAKS_BODI) return jawab({ error: 'terlalu besar' }, 413);
  let badan: any;
  try {
    badan = JSON.parse(teks);
  } catch {
    return jawab({ error: 'JSON rusak' }, 400);
  }
  const since = Number.isFinite(badan?.since) ? Number(badan.since) : 0;
  const items: unknown[] = Array.isArray(badan?.items) ? badan.items : [];
  if (items.length > MAKS_BUTIR || !items.every(butirValid)) {
    return jawab({ error: 'butir tidak valid' }, 400);
  }

  const now = Date.now();
  if (items.length) {
    const upsert = env.DB.prepare(
      `INSERT INTO butir (id, data, upd, del, srv) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET data = excluded.data, upd = excluded.upd,
         del = excluded.del, srv = excluded.srv
       WHERE excluded.upd > butir.upd`,
    );
    await env.DB.batch((items as Butir[]).map((b) => upsert.bind(b.id, b.data, b.upd, b.del, now)));
  }

  const { results } = await env.DB.prepare(
    'SELECT id, data, upd, del, srv FROM butir WHERE srv >= ? ORDER BY srv LIMIT ?',
  )
    .bind(since, MAKS_BALAS)
    .all<Butir & { srv: number }>();
  // Balasan penuh berarti masih ada sisa: kursor maju ke butir terakhir, klien minta lagi.
  const lagi = results.length === MAKS_BALAS;
  const kursor = lagi ? results[results.length - 1].srv : now;
  return jawab({ kursor, lagi, items: results.map(({ id, data, upd, del }) => ({ id, data, upd, del })) });
};
