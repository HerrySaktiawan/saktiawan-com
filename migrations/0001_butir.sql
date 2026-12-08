-- Satu tabel untuk semua butir di halaman "Hari ini".
-- upd = waktu ubah di perangkat (penentu menang saat dua perangkat beda),
-- srv = waktu terima di server (penanda "ada yang baru sejak kapan"),
-- del = 1 berarti dihapus (tetap disimpan supaya penghapusan ikut tersinkron).
CREATE TABLE IF NOT EXISTS butir (
  id   TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  upd  INTEGER NOT NULL,
  del  INTEGER NOT NULL DEFAULT 0,
  srv  INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS butir_srv ON butir (srv);
