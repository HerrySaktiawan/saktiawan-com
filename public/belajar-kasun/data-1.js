// Kurikulum hari 1–10: Pancasila, UUD 1945, UU Desa
// Format soal: [pertanyaan, [pilihan A–D], indeks jawaban benar, pembahasan]
window.KURIKULUM = window.KURIKULUM || [];

KURIKULUM.push({
  day: 1, bidang: "Pancasila", judul: "Sejarah lahirnya Pancasila",
  materi: `
<p>Hampir semua ujian perangkat desa membuka dengan soal sejarah perumusan Pancasila. Hafalkan urutan peristiwa, tanggal, dan tokohnya.</p>
<h3>Urutan peristiwa</h3>
<table>
<tr><th>Tanggal</th><th>Peristiwa</th></tr>
<tr><td>1 Maret 1945</td><td>Pembentukan BPUPKI diumumkan (Dokuritsu Junbi Cosakai). Ketua: <b>dr. K.R.T. Radjiman Wedyodiningrat</b>.</td></tr>
<tr><td>29 Mei – 1 Juni 1945</td><td><b>Sidang I BPUPKI</b>: membahas dasar negara.</td></tr>
<tr><td>29 Mei 1945</td><td>Usulan <b>Mr. Muhammad Yamin</b>.</td></tr>
<tr><td>31 Mei 1945</td><td>Usulan <b>Prof. Dr. Soepomo</b> (paham negara integralistik).</td></tr>
<tr><td>1 Juni 1945</td><td>Pidato <b>Ir. Soekarno</b>, pertama kali memakai nama <b>"Pancasila"</b>. Ditawarkan juga Trisila dan Ekasila (<b>gotong royong</b>).</td></tr>
<tr><td>22 Juni 1945</td><td><b>Panitia Sembilan</b> merumuskan <b>Piagam Jakarta</b> (Jakarta Charter).</td></tr>
<tr><td>10 – 17 Juli 1945</td><td>Sidang II BPUPKI: rancangan UUD.</td></tr>
<tr><td>7 Agustus 1945</td><td>PPKI dibentuk. Ketua Soekarno, wakil Moh. Hatta.</td></tr>
<tr><td>18 Agustus 1945</td><td><b>PPKI mengesahkan UUD 1945</b>; Pancasila termuat di Pembukaan. Ini tanggal <b>Pancasila sah sebagai dasar negara</b>.</td></tr>
</table>
<h3>Anggota Panitia Sembilan</h3>
<p>Ir. Soekarno (ketua), Drs. Moh. Hatta, Mr. Muhammad Yamin, Mr. Achmad Soebardjo, Mr. A.A. Maramis, Abdul Kahar Muzakkir, K.H. Wahid Hasyim, H. Agus Salim, Abikoesno Tjokrosoejoso. <b>Soepomo bukan anggota Panitia Sembilan.</b></p>
<h3>Perubahan sila pertama</h3>
<p>Dalam Piagam Jakarta, sila pertama berbunyi "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya". Karena keberatan dari wakil Indonesia bagian timur, Moh. Hatta berunding dengan tokoh Islam (Ki Bagus Hadikusumo, Kasman Singodimedjo, Teuku Moh. Hasan, dan lainnya). Demi persatuan, rumusannya diubah menjadi <b>"Ketuhanan Yang Maha Esa"</b> pada 18 Agustus 1945.</p>
<h3>Hari peringatan</h3>
<ul>
<li><b>1 Juni</b>: Hari Lahir Pancasila (Keppres No. 24 Tahun 2016), hari libur nasional.</li>
<li><b>1 Oktober</b>: Hari Kesaktian Pancasila.</li>
</ul>`,
  hafalan: ["BPUPKI: ketua Radjiman", "Sidang I: 29 Mei – 1 Juni 1945", "1 Juni: pidato Soekarno, nama Pancasila", "22 Juni: Piagam Jakarta (Panitia Sembilan)", "18 Agustus 1945: PPKI sahkan UUD & Pancasila", "Ekasila = gotong royong"],
  soal: [
    ["Ketua BPUPKI adalah …", ["Ir. Soekarno", "Drs. Moh. Hatta", "dr. K.R.T. Radjiman Wedyodiningrat", "Mr. Muhammad Yamin"], 2, "BPUPKI diketuai dr. K.R.T. Radjiman Wedyodiningrat. Soekarno menjadi ketua PPKI dan Panitia Sembilan."],
    ["Sidang pertama BPUPKI yang membahas dasar negara berlangsung pada …", ["29 Mei – 1 Juni 1945", "10 – 17 Juli 1945", "7 – 18 Agustus 1945", "22 Juni 1945"], 0, "Sidang I BPUPKI: 29 Mei – 1 Juni 1945 (dasar negara). Sidang II: 10 – 17 Juli 1945 (rancangan UUD)."],
    ["Tokoh yang pertama kali menggunakan istilah \"Pancasila\" dalam pidatonya adalah …", ["Mr. Muhammad Yamin", "Prof. Dr. Soepomo", "Ir. Soekarno", "K.H. Wahid Hasyim"], 2, "Ir. Soekarno memakai istilah Pancasila dalam pidato 1 Juni 1945, sehingga 1 Juni diperingati sebagai Hari Lahir Pancasila."],
    ["Piagam Jakarta dirumuskan pada tanggal …", ["1 Juni 1945", "22 Juni 1945", "17 Agustus 1945", "18 Agustus 1945"], 1, "Piagam Jakarta (Jakarta Charter) dirumuskan Panitia Sembilan pada 22 Juni 1945."],
    ["Piagam Jakarta merupakan hasil kerja …", ["PPKI", "Panitia Sembilan", "BPUPKI secara pleno", "KNIP"], 1, "Panitia Sembilan dibentuk untuk menjembatani perbedaan pendapat dan menghasilkan Piagam Jakarta."],
    ["Pancasila disahkan sebagai dasar negara oleh PPKI pada tanggal …", ["1 Juni 1945", "22 Juni 1945", "17 Agustus 1945", "18 Agustus 1945"], 3, "Pada 18 Agustus 1945 PPKI mengesahkan UUD 1945, dan Pancasila tercantum dalam Pembukaannya."],
    ["Rumusan sila pertama dalam Piagam Jakarta diubah menjadi \"Ketuhanan Yang Maha Esa\" terutama demi …", ["kepentingan golongan tertentu", "persatuan dan kesatuan bangsa", "permintaan pemerintah Jepang", "menyesuaikan konstitusi negara lain"], 1, "Perubahan dilakukan karena keberatan wakil Indonesia bagian timur, demi menjaga persatuan bangsa."],
    ["Hari Lahir Pancasila diperingati setiap tanggal …", ["1 Juni", "1 Oktober", "18 Agustus", "22 Juni"], 0, "1 Juni ditetapkan sebagai Hari Lahir Pancasila melalui Keppres No. 24 Tahun 2016. 1 Oktober adalah Hari Kesaktian Pancasila."],
    ["Berikut ini yang BUKAN anggota Panitia Sembilan adalah …", ["Mr. A.A. Maramis", "H. Agus Salim", "Prof. Dr. Soepomo", "Mr. Achmad Soebardjo"], 2, "Soepomo menyampaikan usulan dasar negara pada 31 Mei 1945, tetapi tidak termasuk Panitia Sembilan."],
    ["Menurut Soekarno, jika Pancasila diperas menjadi Ekasila, isinya adalah …", ["Ketuhanan", "Kebangsaan", "Gotong royong", "Musyawarah"], 2, "Pancasila diperas menjadi Trisila (sosio-nasionalisme, sosio-demokrasi, ketuhanan), lalu Ekasila: gotong royong."]
  ]
});

KURIKULUM.push({
  day: 2, bidang: "Pancasila", judul: "Makna sila dan 45 butir Pancasila",
  materi: `
<p>Soal jenis ini biasanya berbentuk "perilaku berikut mencerminkan sila ke berapa?". Kuncinya: kenali kata kunci tiap sila.</p>
<h3>Bunyi sila dan lambangnya (perisai Garuda)</h3>
<table>
<tr><th>Sila</th><th>Bunyi</th><th>Lambang</th><th>Jumlah butir</th></tr>
<tr><td>1</td><td>Ketuhanan Yang Maha Esa</td><td>Bintang</td><td>7</td></tr>
<tr><td>2</td><td>Kemanusiaan yang adil dan beradab</td><td>Rantai</td><td>10</td></tr>
<tr><td>3</td><td>Persatuan Indonesia</td><td>Pohon beringin</td><td>7</td></tr>
<tr><td>4</td><td>Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan</td><td>Kepala banteng</td><td>10</td></tr>
<tr><td>5</td><td>Keadilan sosial bagi seluruh rakyat Indonesia</td><td>Padi dan kapas</td><td>11</td></tr>
</table>
<p>Total <b>45 butir</b> menurut <b>Tap MPR No. I/MPR/2003</b>. Sebelumnya, Tap MPR No. II/MPR/1978 (P4) memuat 36 butir.</p>
<h3>Kata kunci tiap sila</h3>
<ul>
<li><b>Sila 1</b>: beriman, bertakwa, menghormati pemeluk agama lain, kebebasan beribadah, tidak memaksakan agama.</li>
<li><b>Sila 2</b>: persamaan derajat, hak asasi, tenggang rasa, tidak semena-mena, gemar kegiatan kemanusiaan, membela kebenaran dan keadilan.</li>
<li><b>Sila 3</b>: persatuan, cinta tanah air, rela berkorban untuk bangsa, bangga berbangsa Indonesia, Bhinneka Tunggal Ika.</li>
<li><b>Sila 4</b>: musyawarah untuk mufakat, tidak memaksakan kehendak, menghormati hasil musyawarah, mengutamakan kepentingan bersama.</li>
<li><b>Sila 5</b>: adil, gotong royong dan kekeluargaan, menghormati hak orang lain, suka menolong, tidak boros, menghargai karya orang lain, kerja keras.</li>
</ul>
<h3>Contoh penerapan di dusun</h3>
<ul>
<li>Kasun mempertemukan dua warga yang bersengketa dan mencari kesepakatan: <b>sila 4</b>.</li>
<li>Warga bergotong royong memperbaiki jalan dusun: <b>sila 5</b> (butir kegotongroyongan).</li>
<li>Melayani warga tanpa membedakan suku atau agama: <b>sila 2</b>.</li>
<li>Mengibarkan bendera saat 17 Agustus dan ikut lomba kemerdekaan: <b>sila 3</b>.</li>
</ul>`,
  hafalan: ["Butir: 7 – 10 – 7 – 10 – 11 = 45", "Bintang, rantai, beringin, banteng, padi-kapas", "Musyawarah = sila 4", "Gotong royong & adil = sila 5", "Persamaan derajat = sila 2"],
  soal: [
    ["Jumlah butir pengamalan Pancasila menurut Tap MPR No. I/MPR/2003 adalah …", ["36 butir", "40 butir", "45 butir", "50 butir"], 2, "Tap MPR No. I/MPR/2003 merinci 45 butir: 7, 10, 7, 10, 11. Versi P4 (1978) berisi 36 butir."],
    ["Mengutamakan musyawarah dalam mengambil keputusan untuk kepentingan bersama mencerminkan sila ke …", ["2", "3", "4", "5"], 2, "Musyawarah untuk mufakat adalah inti sila ke-4 (kerakyatan)."],
    ["Menghormati kebebasan orang lain menjalankan ibadah sesuai agamanya mencerminkan sila ke …", ["1", "2", "3", "4"], 0, "Kebebasan beribadah dan saling menghormati antarpemeluk agama termasuk butir sila pertama."],
    ["Mengembangkan perbuatan luhur yang mencerminkan sikap kekeluargaan dan kegotongroyongan merupakan butir sila ke …", ["2", "3", "4", "5"], 3, "Butir pertama sila ke-5 berbunyi mengembangkan perbuatan luhur yang mencerminkan sikap dan suasana kekeluargaan dan kegotongroyongan."],
    ["Cinta tanah air dan rela berkorban untuk kepentingan bangsa merupakan pengamalan sila ke …", ["1", "2", "3", "5"], 2, "Cinta tanah air, rela berkorban, dan bangga berbangsa Indonesia adalah butir sila ke-3 (Persatuan Indonesia)."],
    ["Mengakui persamaan derajat setiap manusia tanpa membedakan suku, agama, dan keturunan mencerminkan sila ke …", ["1", "2", "3", "4"], 1, "Persamaan derajat, hak, dan kewajiban asasi termasuk sila ke-2 (Kemanusiaan yang adil dan beradab)."],
    ["Lambang sila keempat pada perisai Garuda Pancasila adalah …", ["Rantai", "Pohon beringin", "Kepala banteng", "Padi dan kapas"], 2, "Kepala banteng melambangkan sila ke-4: banteng adalah hewan sosial yang suka berkumpul, seperti orang bermusyawarah."],
    ["Pohon beringin pada perisai Garuda Pancasila melambangkan sila …", ["Ketuhanan Yang Maha Esa", "Persatuan Indonesia", "Kemanusiaan yang adil dan beradab", "Keadilan sosial"], 1, "Beringin, pohon besar yang akarnya menjalar ke mana-mana dan tempat berteduh, melambangkan sila ke-3 Persatuan Indonesia."],
    ["Padi dan kapas pada perisai Garuda melambangkan …", ["sila ke-2, kemanusiaan", "sila ke-3, persatuan", "sila ke-4, kerakyatan", "sila ke-5, keadilan sosial"], 3, "Padi (pangan) dan kapas (sandang) adalah kebutuhan pokok, melambangkan keadilan sosial bagi seluruh rakyat."],
    ["Dua warga berselisih soal batas pekarangan. Kepala Dusun mempertemukan keduanya dan mencari kesepakatan bersama. Sikap Kasun mencerminkan sila ke …", ["2", "3", "4", "5"], 2, "Menyelesaikan masalah lewat musyawarah untuk mencapai mufakat adalah pengamalan sila ke-4."]
  ]
});

KURIKULUM.push({
  day: 3, bidang: "Pancasila", judul: "Pancasila sebagai dasar negara dan lambang negara",
  materi: `
<h3>Kedudukan dan fungsi Pancasila</h3>
<ul>
<li><b>Dasar negara</b>: landasan penyelenggaraan negara.</li>
<li><b>Sumber dari segala sumber hukum negara</b>, diatur dalam <b>UU No. 12 Tahun 2011</b> Pasal 2 (Pembentukan Peraturan Perundang-undangan).</li>
<li><b>Pandangan hidup</b>, <b>ideologi negara</b>, <b>jiwa dan kepribadian bangsa</b>, <b>perjanjian luhur</b> bangsa.</li>
</ul>
<h3>Pancasila sebagai ideologi terbuka</h3>
<p>Ada tiga tingkat nilai. <b>Nilai dasar</b> (isi sila) tetap. <b>Nilai instrumental</b> (UU, kebijakan) dan <b>nilai praksis</b> (pelaksanaan sehari-hari) dapat berkembang sesuai zaman.</p>
<h3>Hierarki peraturan (UU 12/2011 Pasal 7)</h3>
<ol>
<li>UUD Negara Republik Indonesia Tahun 1945</li>
<li>Ketetapan MPR</li>
<li>Undang-Undang / Peraturan Pemerintah Pengganti UU (Perppu)</li>
<li>Peraturan Pemerintah (PP)</li>
<li>Peraturan Presiden (Perpres)</li>
<li>Peraturan Daerah Provinsi</li>
<li>Peraturan Daerah Kabupaten/Kota</li>
</ol>
<p>Peraturan Desa (Perdes) berada di bawah peraturan-peraturan tersebut dan tidak boleh bertentangan dengannya.</p>
<h3>Lambang negara Garuda Pancasila</h3>
<ul>
<li>Dirancang oleh <b>Sultan Hamid II</b>. Diatur dalam UU No. 24 Tahun 2009 (Bendera, Bahasa, Lambang Negara, serta Lagu Kebangsaan).</li>
<li>Jumlah bulu melambangkan tanggal kemerdekaan 17-8-1945: <b>sayap 17</b> helai tiap sisi, <b>ekor 8</b>, <b>pangkal ekor 19</b>, <b>leher 45</b>.</li>
<li>Semboyan <b>Bhinneka Tunggal Ika</b> berasal dari <b>kitab Sutasoma</b> karya <b>Mpu Tantular</b> pada masa Majapahit. Artinya "berbeda-beda tetapi tetap satu".</li>
</ul>
<h3>Simbol negara lainnya</h3>
<ul>
<li>Bendera Merah Putih: lebar <b>2/3</b> dari panjang (perbandingan 2 : 3).</li>
<li>Lagu kebangsaan Indonesia Raya, ciptaan <b>Wage Rudolf Supratman</b>.</li>
<li>Bahasa negara: Bahasa Indonesia.</li>
</ul>
<h3>Empat konsensus dasar berbangsa</h3>
<p>Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.</p>`,
  hafalan: ["Sumber segala sumber hukum: UU 12/2011", "Hierarki: UUD > Tap MPR > UU/Perppu > PP > Perpres > Perda Prov > Perda Kab", "Bulu Garuda 17-8-19-45", "Sutasoma – Mpu Tantular", "Sultan Hamid II perancang lambang", "Bendera 2 : 3"],
  soal: [
    ["Jumlah bulu pada masing-masing sayap Garuda Pancasila adalah …", ["8", "17", "19", "45"], 1, "Sayap 17 helai melambangkan tanggal 17. Ekor 8 (bulan), pangkal ekor 19, dan leher 45 (tahun 1945)."],
    ["Jumlah bulu pada leher Garuda Pancasila adalah …", ["17", "19", "45", "8"], 2, "Bulu leher 45 helai melambangkan tahun 1945."],
    ["Semboyan Bhinneka Tunggal Ika diambil dari kitab …", ["Negarakertagama", "Sutasoma", "Pararaton", "Arjunawiwaha"], 1, "Bhinneka Tunggal Ika berasal dari kitab Sutasoma. Negarakertagama karya Mpu Prapanca."],
    ["Kitab yang memuat semboyan Bhinneka Tunggal Ika dikarang oleh …", ["Mpu Prapanca", "Mpu Kanwa", "Mpu Tantular", "Mpu Sedah"], 2, "Kitab Sutasoma dikarang Mpu Tantular pada masa Kerajaan Majapahit."],
    ["Perancang lambang negara Garuda Pancasila adalah …", ["Muhammad Yamin", "Sultan Hamid II", "Ki Hajar Dewantara", "W.R. Supratman"], 1, "Lambang Garuda Pancasila dirancang Sultan Hamid II dan disempurnakan bersama panitia lambang negara."],
    ["Pancasila sebagai sumber dari segala sumber hukum negara ditegaskan dalam …", ["UU No. 6 Tahun 2014", "UU No. 12 Tahun 2011", "UU No. 24 Tahun 2009", "UU No. 23 Tahun 2014"], 1, "UU 12/2011 Pasal 2 menyatakan Pancasila merupakan sumber segala sumber hukum negara."],
    ["Dalam hierarki peraturan perundang-undangan, kedudukan tepat di bawah UUD 1945 adalah …", ["Undang-Undang", "Peraturan Pemerintah", "Ketetapan MPR", "Peraturan Presiden"], 2, "Urutannya: UUD 1945, Tap MPR, UU/Perppu, PP, Perpres, Perda Provinsi, Perda Kabupaten/Kota."],
    ["Pancasila sebagai ideologi terbuka berarti …", ["seluruh isi sila boleh diganti sesuai zaman", "nilai dasarnya tetap, sedangkan penjabarannya dapat berkembang sesuai zaman", "menerima semua ideologi asing tanpa saringan", "hanya berlaku bagi golongan tertentu"], 1, "Nilai dasar tetap. Nilai instrumental dan praksis dapat menyesuaikan perkembangan zaman."],
    ["Ukuran bendera Merah Putih adalah …", ["lebar 1/2 dari panjang", "lebar 2/3 dari panjang", "lebar 3/4 dari panjang", "lebar sama dengan panjang"], 1, "Menurut UU 24/2009, bendera berbentuk empat persegi panjang dengan lebar 2/3 dari panjang."],
    ["Pencipta lagu kebangsaan Indonesia Raya adalah …", ["Ismail Marzuki", "C. Simanjuntak", "Wage Rudolf Supratman", "Kusbini"], 2, "Indonesia Raya diciptakan W.R. Supratman dan pertama diperdengarkan pada Kongres Pemuda II, 28 Oktober 1928."]
  ]
});

KURIKULUM.push({
  day: 4, bidang: "UUD 1945", judul: "Pembukaan, sistematika, dan amandemen UUD 1945",
  materi: `
<h3>Pembukaan UUD 1945: empat alinea</h3>
<ol>
<li><b>Alinea 1</b>: kemerdekaan adalah hak segala bangsa, maka penjajahan harus dihapuskan.</li>
<li><b>Alinea 2</b>: perjuangan pergerakan kemerdekaan telah mengantarkan rakyat ke depan pintu gerbang kemerdekaan.</li>
<li><b>Alinea 3</b>: pernyataan kemerdekaan, "atas berkat rahmat Allah Yang Maha Kuasa".</li>
<li><b>Alinea 4</b>: <b>tujuan negara</b>, bentuk negara, dan <b>dasar negara (Pancasila)</b>.</li>
</ol>
<h3>Empat tujuan negara (alinea 4)</h3>
<ol>
<li>Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia</li>
<li>Memajukan kesejahteraan umum</li>
<li>Mencerdaskan kehidupan bangsa</li>
<li>Ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial</li>
</ol>
<h3>Empat kali amandemen</h3>
<table>
<tr><th>Perubahan</th><th>Tanggal</th></tr>
<tr><td>Pertama</td><td>19 Oktober 1999</td></tr>
<tr><td>Kedua</td><td>18 Agustus 2000</td></tr>
<tr><td>Ketiga</td><td>9 November 2001</td></tr>
<tr><td>Keempat</td><td>10 Agustus 2002</td></tr>
</table>
<p>Kesepakatan MPR saat amandemen: <b>Pembukaan tidak diubah</b>, NKRI dipertahankan, sistem presidensial dipertegas, Penjelasan dihapus dan isinya yang normatif dimasukkan ke pasal-pasal.</p>
<h3>Pasal kunci</h3>
<ul>
<li><b>Pasal 1 ayat 1</b>: negara kesatuan berbentuk republik. <b>Ayat 2</b>: kedaulatan di tangan rakyat dan dilaksanakan menurut UUD. <b>Ayat 3</b>: Indonesia adalah <b>negara hukum</b>.</li>
<li><b>Pasal 3 ayat 1</b>: MPR berwenang mengubah dan menetapkan UUD.</li>
<li><b>Pasal 37</b>: usul perubahan diajukan sekurang-kurangnya 1/3 anggota MPR; sidang dihadiri sekurang-kurangnya 2/3 anggota; putusan disetujui sekurang-kurangnya 50% + 1 anggota. <b>Ayat 5: bentuk NKRI tidak dapat diubah.</b></li>
</ul>
<h3>Konstitusi yang pernah berlaku</h3>
<ol>
<li>UUD 1945 (18 Agustus 1945 – 27 Desember 1949)</li>
<li>Konstitusi RIS (1949 – 1950)</li>
<li>UUDS 1950 (1950 – 1959)</li>
<li><b>Dekrit Presiden 5 Juli 1959</b>: kembali ke UUD 1945, berlaku sampai sekarang (dengan amandemen)</li>
</ol>`,
  hafalan: ["Tujuan negara: alinea 4", "Amandemen: 1999, 2000, 2001, 2002", "Pasal 1(3): negara hukum", "Pasal 37(5): bentuk NKRI tak bisa diubah", "Dekrit 5 Juli 1959"],
  soal: [
    ["Tujuan negara Indonesia tercantum dalam Pembukaan UUD 1945 alinea …", ["pertama", "kedua", "ketiga", "keempat"], 3, "Alinea keempat memuat tujuan negara, bentuk negara, dan dasar negara Pancasila."],
    ["UUD 1945 telah mengalami amandemen sebanyak …", ["2 kali", "3 kali", "4 kali", "5 kali"], 2, "Amandemen dilakukan empat kali: 1999, 2000, 2001, dan 2002."],
    ["Amandemen pertama UUD 1945 dilakukan pada tahun …", ["1998", "1999", "2000", "2002"], 1, "Perubahan pertama disahkan MPR pada 19 Oktober 1999."],
    ["Lembaga yang berwenang mengubah dan menetapkan UUD adalah …", ["DPR", "Presiden", "MPR", "Mahkamah Konstitusi"], 2, "Pasal 3 ayat 1 UUD 1945: MPR berwenang mengubah dan menetapkan Undang-Undang Dasar."],
    ["\"Negara Indonesia adalah negara hukum\" merupakan bunyi UUD 1945 …", ["Pasal 1 ayat 1", "Pasal 1 ayat 2", "Pasal 1 ayat 3", "Pasal 27 ayat 1"], 2, "Pasal 1 ayat 3 hasil amandemen ketiga menegaskan Indonesia negara hukum."],
    ["Menurut Pasal 37 ayat 5 UUD 1945, hal yang tidak dapat dilakukan perubahan adalah …", ["sistem pemerintahan", "bentuk Negara Kesatuan Republik Indonesia", "jumlah anggota DPR", "masa jabatan presiden"], 1, "Pasal 37 ayat 5: khusus mengenai bentuk NKRI tidak dapat dilakukan perubahan."],
    ["Indonesia kembali memberlakukan UUD 1945 melalui …", ["Supersemar", "Dekrit Presiden 5 Juli 1959", "Konferensi Meja Bundar", "Sidang Umum MPR 1999"], 1, "Dekrit Presiden 5 Juli 1959 membubarkan Konstituante dan memberlakukan kembali UUD 1945."],
    ["\"Mencerdaskan kehidupan bangsa\" dalam Pembukaan UUD 1945 merupakan …", ["dasar negara", "tujuan negara", "bentuk negara", "pernyataan kemerdekaan"], 1, "Mencerdaskan kehidupan bangsa adalah salah satu dari empat tujuan negara di alinea keempat."],
    ["Alinea pertama Pembukaan UUD 1945 berisi …", ["kemerdekaan ialah hak segala bangsa dan penjajahan harus dihapuskan", "pernyataan kemerdekaan atas berkat rahmat Allah", "tujuan negara Indonesia", "dasar negara Pancasila"], 0, "Alinea pertama berisi dalil bahwa kemerdekaan adalah hak segala bangsa dan penjajahan harus dihapuskan."],
    ["Konstitusi yang berlaku di Indonesia pada tahun 1949–1950 adalah …", ["UUD 1945", "Konstitusi RIS", "UUDS 1950", "Piagam Jakarta"], 1, "Setelah KMB, Indonesia menjadi Republik Indonesia Serikat dengan Konstitusi RIS (1949–1950)."]
  ]
});

KURIKULUM.push({
  day: 5, bidang: "UUD 1945", judul: "Lembaga-lembaga negara",
  materi: `
<h3>Lembaga negara menurut UUD 1945</h3>
<table>
<tr><th>Lembaga</th><th>Isi pokok</th><th>Pasal</th></tr>
<tr><td><b>MPR</b></td><td>Terdiri atas anggota <b>DPR dan DPD</b>. Mengubah dan menetapkan UUD, melantik Presiden/Wapres, dapat memberhentikan Presiden/Wapres atas usul DPR.</td><td>2, 3</td></tr>
<tr><td><b>DPR</b></td><td>Memegang kekuasaan membentuk UU. Tiga fungsi: <b>legislasi, anggaran, pengawasan</b>.</td><td>19–22B</td></tr>
<tr><td><b>DPD</b></td><td>Wakil daerah, jumlah anggota tiap provinsi sama. Dapat mengajukan RUU yang berkaitan dengan otonomi daerah.</td><td>22C, 22D</td></tr>
<tr><td><b>Presiden</b></td><td>Dipilih langsung oleh rakyat (6A). Masa jabatan <b>5 tahun</b>, dapat dipilih kembali satu kali (7). Pemegang kekuasaan tertinggi atas AD, AL, AU (10).</td><td>4–16</td></tr>
<tr><td><b>MA</b></td><td>Mengadili tingkat <b>kasasi</b>; menguji peraturan di bawah UU terhadap UU.</td><td>24A</td></tr>
<tr><td><b>MK</b></td><td>Menguji <b>UU terhadap UUD</b>, sengketa kewenangan lembaga negara, pembubaran parpol, perselisihan hasil pemilu. <b>9 hakim konstitusi</b>.</td><td>24C</td></tr>
<tr><td><b>KY</b></td><td>Mengusulkan pengangkatan hakim agung; menjaga kehormatan hakim.</td><td>24B</td></tr>
<tr><td><b>BPK</b></td><td>Memeriksa pengelolaan dan tanggung jawab keuangan negara.</td><td>23E</td></tr>
</table>
<h3>Pemilu (Pasal 22E)</h3>
<ul>
<li>Dilaksanakan <b>lima tahun sekali</b>.</li>
<li>Asas: <b>langsung, umum, bebas, rahasia, jujur, dan adil</b> (luber jurdil).</li>
<li>Memilih anggota DPR, DPD, Presiden dan Wapres, serta DPRD.</li>
</ul>
<h3>Pemerintahan sekarang</h3>
<p>Pemilu serentak 14 Februari 2024 menghasilkan Presiden <b>Prabowo Subianto</b> dan Wakil Presiden <b>Gibran Rakabuming Raka</b>, dilantik 20 Oktober 2024 untuk masa jabatan 2024–2029. Prabowo adalah <b>presiden ke-8</b> RI.</p>
<p><b>Cara cepat membedakan MA dan MK:</b> MK menguji UU terhadap <b>UUD</b>. MA menguji aturan <b>di bawah UU</b> (PP, Perpres, Perda) terhadap UU.</p>`,
  hafalan: ["MPR = DPR + DPD", "DPR: legislasi, anggaran, pengawasan", "MK: uji UU vs UUD, 9 hakim", "MA: kasasi, uji aturan di bawah UU", "KY: usul hakim agung", "BPK: periksa keuangan negara", "Pemilu 5 tahun, luber jurdil"],
  soal: [
    ["MPR terdiri atas anggota …", ["DPR dan DPRD", "DPR dan DPD", "DPD dan DPRD", "DPR, DPD, dan Presiden"], 1, "Pasal 2 ayat 1 UUD 1945: MPR terdiri atas anggota DPR dan anggota DPD yang dipilih melalui pemilu."],
    ["Lembaga yang berwenang menguji undang-undang terhadap UUD adalah …", ["Mahkamah Agung", "Mahkamah Konstitusi", "Komisi Yudisial", "DPR"], 1, "Pasal 24C: MK berwenang menguji UU terhadap UUD."],
    ["Lembaga yang berwenang menguji peraturan di bawah undang-undang terhadap undang-undang adalah …", ["Mahkamah Agung", "Mahkamah Konstitusi", "BPK", "MPR"], 0, "Pasal 24A: MA berwenang mengadili kasasi dan menguji peraturan di bawah UU terhadap UU."],
    ["Lembaga yang berwenang mengusulkan pengangkatan hakim agung adalah …", ["DPR", "Presiden", "Komisi Yudisial", "Mahkamah Konstitusi"], 2, "Pasal 24B: Komisi Yudisial mengusulkan pengangkatan hakim agung dan menjaga kehormatan hakim."],
    ["Lembaga yang bertugas memeriksa pengelolaan dan tanggung jawab keuangan negara adalah …", ["BPK", "OJK", "Bank Indonesia", "KPK"], 0, "Pasal 23E: BPK memeriksa pengelolaan dan tanggung jawab keuangan negara."],
    ["Tiga fungsi DPR adalah …", ["legislasi, anggaran, pengawasan", "eksekutif, legislatif, yudikatif", "legislasi, yudikasi, pengawasan", "anggaran, pemeriksaan, peradilan"], 0, "Pasal 20A ayat 1: DPR memiliki fungsi legislasi, fungsi anggaran, dan fungsi pengawasan."],
    ["Jumlah hakim konstitusi adalah …", ["5 orang", "7 orang", "9 orang", "11 orang"], 2, "MK mempunyai 9 hakim konstitusi: 3 diajukan MA, 3 oleh DPR, dan 3 oleh Presiden."],
    ["Presiden memegang kekuasaan tertinggi atas Angkatan Darat, Laut, dan Udara. Hal ini diatur dalam UUD 1945 …", ["Pasal 4", "Pasal 7", "Pasal 10", "Pasal 30"], 2, "Pasal 10: Presiden memegang kekuasaan yang tertinggi atas Angkatan Darat, Angkatan Laut, dan Angkatan Udara."],
    ["Menurut Pasal 22E UUD 1945, pemilihan umum dilaksanakan setiap …", ["4 tahun sekali", "5 tahun sekali", "6 tahun sekali", "8 tahun sekali"], 1, "Pemilu dilaksanakan secara luber jurdil setiap lima tahun sekali."],
    ["Asas pemilihan umum di Indonesia adalah …", ["langsung, umum, bebas, rahasia, jujur, dan adil", "langsung, terbuka, bebas, dan adil", "tidak langsung, umum, bebas, rahasia", "umum, terbuka, jujur, dan rahasia"], 0, "Asas pemilu: langsung, umum, bebas, rahasia, jujur, dan adil (luber jurdil)."]
  ]
});

KURIKULUM.push({
  day: 6, bidang: "UUD 1945", judul: "Pasal-pasal penting: HAM, warga negara, daerah, ekonomi",
  materi: `
<p>Pasal-pasal ini paling sering keluar dalam bentuk "isi Pasal X adalah …" atau sebaliknya.</p>
<table>
<tr><th>Pasal</th><th>Isi</th></tr>
<tr><td>18</td><td>NKRI dibagi atas provinsi, lalu kabupaten/kota. Pemda menjalankan otonomi seluas-luasnya.</td></tr>
<tr><td><b>18B ayat 2</b></td><td>Negara <b>mengakui dan menghormati kesatuan masyarakat hukum adat</b> beserta hak tradisionalnya. Ini dasar konstitusional pengakuan <b>desa</b>.</td></tr>
<tr><td>26</td><td>Warga negara: orang bangsa Indonesia asli dan orang bangsa lain yang disahkan UU.</td></tr>
<tr><td>27 ayat 1</td><td>Semua warga negara bersamaan kedudukannya dalam hukum dan pemerintahan.</td></tr>
<tr><td>27 ayat 2</td><td>Hak atas pekerjaan dan penghidupan yang layak.</td></tr>
<tr><td><b>27 ayat 3</b></td><td>Hak dan kewajiban ikut serta dalam <b>upaya pembelaan negara</b>.</td></tr>
<tr><td>28A – 28I</td><td>Hak asasi manusia (hak hidup, berkeluarga, pendidikan, berpendapat, beragama, dll).</td></tr>
<tr><td><b>28J</b></td><td><b>Kewajiban menghormati HAM orang lain</b>; pelaksanaan hak dibatasi undang-undang.</td></tr>
<tr><td>29 ayat 2</td><td>Negara menjamin kemerdekaan tiap penduduk memeluk agama dan beribadat.</td></tr>
<tr><td>30</td><td>Hak dan kewajiban pertahanan dan keamanan; sistem <b>Sishankamrata</b> (pertahanan dan keamanan rakyat semesta).</td></tr>
<tr><td>31</td><td>Hak pendidikan; wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya; anggaran pendidikan <b>minimal 20%</b> dari APBN dan APBD.</td></tr>
<tr><td><b>33</b></td><td>Ayat 1: perekonomian sebagai <b>usaha bersama berdasar asas kekeluargaan</b>. Ayat 3: <b>bumi, air, dan kekayaan alam</b> dikuasai negara untuk sebesar-besar kemakmuran rakyat.</td></tr>
<tr><td><b>34</b></td><td>Ayat 1: <b>fakir miskin dan anak terlantar dipelihara oleh negara</b>. Ayat 2: sistem jaminan sosial.</td></tr>
<tr><td>35 / 36 / 36A / 36B</td><td>Bendera / Bahasa / Lambang negara / Lagu kebangsaan.</td></tr>
</table>
<h3>Hubungannya dengan kerja Kasun</h3>
<ul>
<li>Bansos dan BLT Desa melaksanakan amanat <b>Pasal 34</b>.</li>
<li>Siskamling dan Linmas di dusun adalah wujud <b>Sishankamrata (Pasal 30)</b>.</li>
<li>Pengakuan hak asal-usul desa berakar pada <b>Pasal 18B ayat 2</b>.</li>
</ul>`,
  hafalan: ["18B(2): masyarakat hukum adat", "27(3): bela negara", "28J: hormati HAM orang lain", "31(4): pendidikan ≥ 20%", "33(3): bumi air kekayaan alam", "34(1): fakir miskin dipelihara negara"],
  soal: [
    ["Menurut UUD 1945, anggaran pendidikan sekurang-kurangnya … dari APBN dan APBD.", ["10%", "15%", "20%", "25%"], 2, "Pasal 31 ayat 4: negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD."],
    ["\"Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat\" adalah bunyi …", ["Pasal 27 ayat 2", "Pasal 33 ayat 3", "Pasal 34 ayat 1", "Pasal 31 ayat 1"], 1, "Ini bunyi Pasal 33 ayat 3 UUD 1945."],
    ["Fakir miskin dan anak terlantar dipelihara oleh negara. Ketentuan ini terdapat dalam …", ["Pasal 28", "Pasal 31", "Pasal 33", "Pasal 34"], 3, "Pasal 34 ayat 1 UUD 1945."],
    ["Pengakuan negara terhadap kesatuan masyarakat hukum adat beserta hak tradisionalnya diatur dalam …", ["Pasal 18 ayat 1", "Pasal 18A", "Pasal 18B ayat 2", "Pasal 26"], 2, "Pasal 18B ayat 2 menjadi salah satu dasar konstitusional pengakuan desa dan desa adat."],
    ["Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Hal ini diatur dalam …", ["Pasal 27 ayat 1", "Pasal 27 ayat 3", "Pasal 28A", "Pasal 29 ayat 2"], 1, "Pasal 27 ayat 3 mengatur hak dan kewajiban bela negara."],
    ["Pasal 28J UUD 1945 mengatur tentang …", ["hak untuk hidup", "kewajiban menghormati hak asasi orang lain", "kebebasan beragama", "hak atas pendidikan"], 1, "Pasal 28J: setiap orang wajib menghormati HAM orang lain, dan pelaksanaan hak dibatasi undang-undang."],
    ["Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agama. Ketentuan ini terdapat dalam …", ["Pasal 28E ayat 1", "Pasal 29 ayat 1", "Pasal 29 ayat 2", "Pasal 30 ayat 1"], 2, "Pasal 29 ayat 2. Ayat 1 berbunyi: Negara berdasar atas Ketuhanan Yang Maha Esa."],
    ["Sistem pertahanan dan keamanan negara Indonesia adalah …", ["Sishankamrata", "Siskamling", "Wajib militer", "Hankamnas"], 0, "Pasal 30 ayat 2: usaha pertahanan dan keamanan dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta (Sishankamrata)."],
    ["Bahasa negara ialah Bahasa Indonesia. Ketentuan ini terdapat dalam …", ["Pasal 35", "Pasal 36", "Pasal 36A", "Pasal 36B"], 1, "Pasal 35: bendera; 36: bahasa; 36A: lambang negara; 36B: lagu kebangsaan."],
    ["Menurut Pasal 33 ayat 1 UUD 1945, perekonomian disusun sebagai usaha bersama berdasar atas asas …", ["persaingan bebas", "kekeluargaan", "liberalisme", "keuntungan"], 1, "Pasal 33 ayat 1: perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan."]
  ]
});

KURIKULUM.push({
  day: 7, bidang: "Tryout", judul: "Tryout 1: Pancasila dan UUD 1945",
  tryout: { dari: 1, sampai: 6, jumlah: 25, menit: 30 },
  materi: `
<p>Hari ini tidak ada materi baru. Kerjakan tryout seperti ujian sungguhan: <b>25 soal acak dari sesi 1–6, waktu 30 menit</b>. Soal dan urutan pilihan diacak setiap kali.</p>
<h3>Cara mengerjakan ala CAT</h3>
<ol>
<li>Kerjakan dulu soal yang langsung Anda tahu. Lewati soal yang ragu dan tandai.</li>
<li>Jangan berhenti lebih dari 1 menit di satu soal.</li>
<li>Kembali ke soal bertanda setelah semua soal mudah selesai.</li>
<li>Pastikan tidak ada soal kosong sebelum menekan Selesai. Tidak ada pengurangan nilai untuk jawaban salah.</li>
</ol>
<p>Setelah tryout, baca semua pembahasan, terutama soal yang salah. Ulangi materi hari yang paling banyak salahnya.</p>`,
  soal: []
});

KURIKULUM.push({
  day: 8, bidang: "Pemerintahan Desa", judul: "UU Desa: pengertian, kewenangan, dan asas",
  materi: `
<p>Mulai hari ini kita masuk materi inti untuk calon perangkat desa: <b>Pengetahuan tentang Pemerintahan Desa</b>.</p>
<h3>Dasar hukum</h3>
<ul>
<li><b>UU No. 6 Tahun 2014</b> tentang Desa (disahkan 15 Januari 2014).</li>
<li>Diubah oleh UU No. 6 Tahun 2023 (penetapan Perppu Cipta Kerja) dan perubahan kedua <b>UU No. 3 Tahun 2024</b>.</li>
<li>Aturan pelaksana terbaru: <b>PP No. 16 Tahun 2026</b>, yang mencabut PP 43/2014 jo. PP 47/2015 jo. PP 11/2019.</li>
<li><b>15 Januari</b> diperingati sebagai <b>Hari Desa Nasional</b>.</li>
</ul>
<h3>Pengertian penting (Pasal 1)</h3>
<ul>
<li><b>Desa</b>: kesatuan masyarakat hukum yang memiliki batas wilayah dan berwenang mengatur serta mengurus urusan pemerintahan dan kepentingan masyarakat setempat berdasarkan prakarsa masyarakat, hak asal-usul, dan/atau hak tradisional yang diakui dan dihormati dalam sistem pemerintahan NKRI.</li>
<li><b>Pemerintahan Desa</b>: <i>penyelenggaraan</i> urusan pemerintahan dan kepentingan masyarakat setempat.</li>
<li><b>Pemerintah Desa</b>: <b>Kepala Desa</b> dibantu <b>perangkat desa</b> sebagai unsur penyelenggara pemerintahan desa.</li>
<li>Jenis desa: <b>Desa</b> dan <b>Desa Adat</b>. Desa berkedudukan di wilayah <b>kabupaten/kota</b>.</li>
</ul>
<h3>Kewenangan desa (Pasal 19)</h3>
<ol>
<li>Kewenangan berdasarkan <b>hak asal-usul</b></li>
<li>Kewenangan <b>lokal berskala desa</b></li>
<li>Kewenangan yang <b>ditugaskan</b> oleh Pemerintah, Pemda provinsi, atau Pemda kabupaten/kota</li>
<li>Kewenangan lain yang ditugaskan sesuai peraturan perundang-undangan</li>
</ol>
<p>Pertahanan, moneter, dan politik luar negeri adalah urusan pemerintah pusat, bukan kewenangan desa.</p>
<h3>Asas pengaturan desa (Pasal 3)</h3>
<p>Rekognisi, subsidiaritas, keberagaman, kebersamaan, kegotongroyongan, kekeluargaan, musyawarah, demokrasi, kemandirian, partisipasi, kesetaraan, pemberdayaan, keberlanjutan.</p>
<ul>
<li><b>Rekognisi</b>: pengakuan terhadap hak asal-usul.</li>
<li><b>Subsidiaritas</b>: penetapan kewenangan berskala lokal dan pengambilan keputusan secara lokal untuk kepentingan masyarakat desa.</li>
</ul>
<h3>Asas penyelenggaraan pemerintahan desa (Pasal 24)</h3>
<p>Kepastian hukum, tertib penyelenggaraan pemerintahan, tertib kepentingan umum, keterbukaan, proporsionalitas, profesionalitas, akuntabilitas, efektivitas dan efisiensi, kearifan lokal, keberagaman, partisipatif.</p>
<p><b>Jangan tertukar:</b> asas <i>pengaturan</i> (Pasal 3) dimulai dengan rekognisi dan subsidiaritas. Asas <i>penyelenggaraan</i> (Pasal 24) dimulai dengan kepastian hukum.</p>`,
  hafalan: ["UU 6/2014, diubah UU 3/2024", "Pemerintah Desa = Kades + perangkat desa", "Rekognisi = pengakuan hak asal-usul", "Subsidiaritas = kewenangan & keputusan lokal", "Hari Desa Nasional 15 Januari"],
  soal: [
    ["Undang-undang yang mengatur tentang desa adalah …", ["UU No. 23 Tahun 2014", "UU No. 6 Tahun 2014", "UU No. 32 Tahun 2004", "UU No. 12 Tahun 2011"], 1, "UU No. 6 Tahun 2014 tentang Desa. UU 23/2014 mengatur pemerintahan daerah."],
    ["Perubahan kedua atas UU Desa yang antara lain mengubah masa jabatan kepala desa adalah …", ["UU No. 3 Tahun 2024", "UU No. 11 Tahun 2020", "UU No. 1 Tahun 2022", "UU No. 7 Tahun 2017"], 0, "UU No. 3 Tahun 2024 adalah perubahan kedua UU Desa; masa jabatan Kades menjadi 8 tahun."],
    ["Menurut UU Desa, Pemerintah Desa adalah …", ["Kepala Desa dan BPD", "Kepala Desa dibantu perangkat desa", "BPD dan lembaga kemasyarakatan", "Camat dan Kepala Desa"], 1, "Pemerintah Desa adalah Kepala Desa dibantu perangkat desa sebagai unsur penyelenggara pemerintahan desa. BPD bukan bagian dari Pemerintah Desa."],
    ["Asas rekognisi dalam pengaturan desa berarti …", ["pengambilan keputusan secara lokal", "pengakuan terhadap hak asal-usul", "kebersamaan dan gotong royong", "keterbukaan informasi"], 1, "Rekognisi adalah pengakuan terhadap hak asal-usul desa."],
    ["Penetapan kewenangan berskala lokal dan pengambilan keputusan secara lokal untuk kepentingan masyarakat desa disebut asas …", ["rekognisi", "subsidiaritas", "kemandirian", "partisipasi"], 1, "Itulah definisi asas subsidiaritas menurut penjelasan Pasal 3 UU Desa."],
    ["Berikut ini yang BUKAN kewenangan desa adalah …", ["kewenangan berdasarkan hak asal-usul", "kewenangan lokal berskala desa", "kewenangan di bidang pertahanan negara", "kewenangan yang ditugaskan pemerintah daerah"], 2, "Pertahanan adalah urusan absolut pemerintah pusat."],
    ["Hari Desa Nasional diperingati setiap tanggal …", ["15 Januari", "1 Juni", "12 Juli", "10 November"], 0, "Hari Desa Nasional jatuh pada 15 Januari, bertepatan dengan disahkannya UU 6/2014."],
    ["Jenis desa menurut UU No. 6 Tahun 2014 adalah …", ["desa dan kelurahan", "desa dan desa adat", "desa swadaya dan desa swasembada", "desa induk dan desa pemekaran"], 1, "UU Desa mengenal Desa dan Desa Adat. Kelurahan adalah perangkat daerah, bukan desa."],
    ["Keterbukaan, akuntabilitas, dan kearifan lokal termasuk dalam …", ["asas pengaturan desa", "asas penyelenggaraan pemerintahan desa", "tujuan pembangunan desa", "fungsi BPD"], 1, "Pasal 24 UU Desa memuat asas penyelenggaraan pemerintahan desa, antara lain keterbukaan, akuntabilitas, dan kearifan lokal."],
    ["Desa berkedudukan di wilayah …", ["provinsi", "kecamatan", "kabupaten/kota", "kelurahan"], 2, "Pasal 5 UU Desa: Desa berkedudukan di wilayah Kabupaten/Kota."]
  ]
});

KURIKULUM.push({
  day: 9, bidang: "Pemerintahan Desa", judul: "Kepala Desa: tugas, wewenang, larangan",
  materi: `
<h3>Tugas Kepala Desa (Pasal 26 ayat 1)</h3>
<p>Kades bertugas menyelenggarakan <b>pemerintahan desa</b>, melaksanakan <b>pembangunan desa</b>, <b>pembinaan kemasyarakatan</b> desa, dan <b>pemberdayaan masyarakat</b> desa. Empat bidang ini juga menjadi bidang belanja APBDes.</p>
<h3>Wewenang Kepala Desa (Pasal 26 ayat 2, antara lain)</h3>
<ul>
<li>Memimpin penyelenggaraan pemerintahan desa</li>
<li><b>Mengangkat dan memberhentikan perangkat desa</b></li>
<li><b>Memegang kekuasaan pengelolaan keuangan dan aset desa</b></li>
<li>Menetapkan Peraturan Desa dan APBDes</li>
<li>Membina kehidupan masyarakat, ketenteraman, dan ketertiban</li>
<li>Mengembangkan sumber pendapatan desa</li>
</ul>
<h3>Masa jabatan (UU 3/2024)</h3>
<ul>
<li><b>8 tahun</b> sejak pelantikan.</li>
<li>Dapat menjabat paling banyak <b>2 kali</b> masa jabatan, berturut-turut atau tidak.</li>
<li>Dilantik oleh <b>Bupati/Wali Kota</b> atau pejabat yang ditunjuk.</li>
</ul>
<h3>Syarat calon kepala desa (antara lain)</h3>
<ul>
<li>WNI, bertakwa, setia pada Pancasila dan UUD 1945</li>
<li>Pendidikan paling rendah <b>SMP atau sederajat</b></li>
<li>Usia paling rendah <b>25 tahun</b> saat mendaftar</li>
</ul>
<p>Bandingkan dengan perangkat desa: minimal <b>SMA</b> dan usia <b>20–42 tahun</b>. Ini sering dijadikan soal jebakan.</p>
<h3>Kewajiban melapor (Pasal 27)</h3>
<ul>
<li>Laporan penyelenggaraan pemerintahan desa setiap akhir tahun anggaran kepada <b>Bupati/Wali Kota</b>.</li>
<li>Laporan penyelenggaraan pada akhir masa jabatan kepada Bupati/Wali Kota.</li>
<li>Laporan keterangan penyelenggaraan pemerintahan secara tertulis setiap akhir tahun anggaran kepada <b>BPD</b>.</li>
<li>Menginformasikan penyelenggaraan pemerintahan secara tertulis kepada <b>masyarakat</b>.</li>
</ul>
<h3>Larangan Kepala Desa (Pasal 29, antara lain)</h3>
<p>Merugikan kepentingan umum, menyalahgunakan wewenang, melakukan korupsi, kolusi, dan nepotisme (KKN), <b>menjadi pengurus partai politik</b>, ikut serta atau terlibat dalam kampanye pemilu dan/atau pilkada, merangkap jabatan sebagai anggota BPD, DPR, atau DPRD, serta meninggalkan tugas lebih dari 30 hari kerja berturut-turut tanpa alasan jelas. Larangan yang sangat mirip juga berlaku bagi perangkat desa (Pasal 51).</p>`,
  hafalan: ["Tugas Kades: pemerintahan, pembangunan, pembinaan, pemberdayaan", "8 tahun, maks 2 kali", "Calon Kades: ≥ 25 th, min SMP", "Lapor ke Bupati, keterangan ke BPD, info ke masyarakat", "Kades angkat & berhentikan perangkat desa"],
  soal: [
    ["Menurut UU No. 3 Tahun 2024, masa jabatan kepala desa adalah …", ["5 tahun", "6 tahun", "8 tahun", "10 tahun"], 2, "UU 3/2024 mengubah masa jabatan Kades dari 6 tahun menjadi 8 tahun."],
    ["Kepala desa dapat menjabat paling banyak …", ["1 kali masa jabatan", "2 kali masa jabatan", "3 kali masa jabatan", "tanpa batas"], 1, "Setelah UU 3/2024: paling banyak 2 kali masa jabatan (sebelumnya 3 kali × 6 tahun)."],
    ["Tugas kepala desa meliputi penyelenggaraan pemerintahan desa, pembangunan desa, pembinaan kemasyarakatan, dan …", ["pengawasan BPD", "pemberdayaan masyarakat desa", "pemungutan pajak daerah", "pengadilan adat"], 1, "Pasal 26 ayat 1: tugas Kades meliputi empat bidang, salah satunya pemberdayaan masyarakat desa."],
    ["Pejabat yang berwenang mengangkat dan memberhentikan perangkat desa adalah …", ["Camat", "Bupati", "Kepala Desa", "Ketua BPD"], 2, "Pasal 26 ayat 2 huruf b: Kades berwenang mengangkat dan memberhentikan perangkat desa, setelah konsultasi dengan Camat."],
    ["Kepala desa terpilih dilantik oleh …", ["Camat", "Bupati/Wali Kota atau pejabat yang ditunjuk", "Gubernur", "Ketua BPD"], 1, "Kades terpilih dilantik oleh Bupati/Wali Kota atau pejabat yang ditunjuk."],
    ["Usia paling rendah calon kepala desa saat mendaftar adalah …", ["20 tahun", "21 tahun", "25 tahun", "30 tahun"], 2, "Pasal 33 UU Desa: calon Kades berusia paling rendah 25 tahun. Perangkat desa 20–42 tahun."],
    ["Pendidikan paling rendah calon kepala desa adalah …", ["SD/sederajat", "SMP/sederajat", "SMA/sederajat", "Diploma III"], 1, "Calon Kades paling rendah tamat SMP. Calon perangkat desa paling rendah SMA."],
    ["Laporan keterangan penyelenggaraan pemerintahan desa secara tertulis setiap akhir tahun anggaran disampaikan Kades kepada …", ["Bupati", "Camat", "BPD", "Gubernur"], 2, "Pasal 27 huruf c: laporan keterangan disampaikan kepada BPD. Laporan penyelenggaraan disampaikan kepada Bupati."],
    ["Berikut ini yang termasuk larangan bagi kepala desa adalah …", ["mengembangkan sumber pendapatan desa", "menjadi pengurus partai politik", "membina ketenteraman masyarakat", "menetapkan APBDes"], 1, "Pasal 29: Kades dilarang menjadi pengurus partai politik. Pilihan lain adalah wewenang Kades."],
    ["Pemegang kekuasaan pengelolaan keuangan dan aset desa adalah …", ["Sekretaris Desa", "Kaur Keuangan", "Kepala Desa", "Ketua BPD"], 2, "Pasal 26 ayat 2 huruf c: Kades memegang kekuasaan pengelolaan keuangan dan aset desa."]
  ]
});

KURIKULUM.push({
  day: 10, bidang: "Pemerintahan Desa", judul: "Perangkat desa dan struktur organisasi (SOTK)",
  materi: `
<p>Aturan pokok: <b>Permendagri No. 84 Tahun 2015</b> tentang Susunan Organisasi dan Tata Kerja Pemerintah Desa.</p>
<h3>Perangkat desa terdiri atas</h3>
<table>
<tr><th>Unsur</th><th>Pimpinan</th><th>Isi</th></tr>
<tr><td><b>Sekretariat Desa</b></td><td>Sekretaris Desa</td><td>Dibantu kepala urusan (Kaur), paling banyak 3: <b>Tata Usaha & Umum</b>, <b>Keuangan</b>, <b>Perencanaan</b>.</td></tr>
<tr><td><b>Pelaksana Kewilayahan</b></td><td>Kepala Dusun (atau sebutan lain)</td><td>Jumlahnya sesuai pembagian wilayah desa. Sumberejo membuka Kasun <b>Ngasem</b> dan <b>Jetak</b>.</td></tr>
<tr><td><b>Pelaksana Teknis</b></td><td>Kepala Seksi (Kasi)</td><td>Paling banyak 3: <b>Pemerintahan</b>, <b>Kesejahteraan</b>, <b>Pelayanan</b>.</td></tr>
</table>
<p>Desa swasembada dan swakarya: 3 urusan dan 3 seksi. Desa swadaya: paling sedikit 2 urusan dan 2 seksi.</p>
<p>Perangkat desa berkedudukan sebagai <b>unsur pembantu Kepala Desa</b> dan <b>bertanggung jawab kepada Kepala Desa</b>.</p>
<h3>Tugas masing-masing jabatan</h3>
<ul>
<li><b>Sekretaris Desa</b>: membantu Kades di bidang administrasi pemerintahan; koordinator pelaksana pengelolaan keuangan desa.</li>
<li><b>Kaur Tata Usaha & Umum</b>: tata naskah, administrasi surat-menyurat, arsip, ekspedisi, penataan administrasi perangkat desa, penyediaan prasarana kantor, <b>inventarisasi aset</b>, perjalanan dinas, pelayanan umum. (Jabatan ini juga dibuka di Sumberejo.)</li>
<li><b>Kaur Keuangan</b>: administrasi keuangan, sumber pendapatan dan pengeluaran, verifikasi, penghasilan Kades dan perangkat. Menjalankan fungsi kebendaharaan.</li>
<li><b>Kaur Perencanaan</b>: mengoordinasikan perencanaan, menyusun rencana APBDes, inventarisasi data pembangunan, monitoring dan evaluasi, menyusun <b>RPJMDes</b> dan <b>RKPDes</b>, laporan.</li>
<li><b>Kasi Pemerintahan</b>: tata praja, rancangan regulasi desa, pertanahan, ketenteraman dan ketertiban, perlindungan masyarakat, kependudukan, penataan wilayah, profil desa.</li>
<li><b>Kasi Kesejahteraan</b>: pembangunan sarana prasarana, pendidikan, kesehatan, pemberdayaan masyarakat, pemuda, olahraga, karang taruna.</li>
<li><b>Kasi Pelayanan</b>: penyuluhan hak dan kewajiban masyarakat, partisipasi masyarakat, nilai sosial budaya, keagamaan, ketenagakerjaan.</li>
</ul>
<h3>Bagan sederhana</h3>
<pre>                KEPALA DESA ─ ─ ─ BPD (mitra)
                     │
   ┌─────────────────┼──────────────────┐
SEKRETARIS DESA   KASI (teknis)    KEPALA DUSUN (kewilayahan)
 ├ Kaur TU & Umum   ├ Pemerintahan    ├ Dusun Ngasem
 ├ Kaur Keuangan    ├ Kesejahteraan   ├ Dusun Jetak
 └ Kaur Perencanaan └ Pelayanan       └ …</pre>`,
  hafalan: ["Permendagri 84/2015 (SOTK)", "Sekretariat – Kewilayahan – Teknis", "Kasun = pelaksana kewilayahan", "3 Kaur: TU&Umum, Keuangan, Perencanaan", "3 Kasi: Pemerintahan, Kesejahteraan, Pelayanan", "Perangkat bertanggung jawab kepada Kades"],
  soal: [
    ["Menurut Permendagri No. 84 Tahun 2015, perangkat desa terdiri atas …", ["Sekretariat Desa, Pelaksana Kewilayahan, dan Pelaksana Teknis", "Kepala Desa, BPD, dan LPM", "Sekdes, Bendahara, dan RT/RW", "Kaur, Kasi, dan BPD"], 0, "Perangkat desa: Sekretariat Desa, Pelaksana Kewilayahan, dan Pelaksana Teknis."],
    ["Kepala Dusun termasuk unsur …", ["Sekretariat Desa", "Pelaksana Teknis", "Pelaksana Kewilayahan", "Badan Permusyawaratan Desa"], 2, "Kasun adalah unsur pembantu Kades sebagai satuan tugas kewilayahan."],
    ["Sekretariat Desa dipimpin oleh …", ["Kepala Desa", "Sekretaris Desa", "Kaur Tata Usaha dan Umum", "Ketua BPD"], 1, "Sekretariat Desa dipimpin Sekretaris Desa dan dibantu para Kaur."],
    ["Kepala Urusan Tata Usaha dan Umum termasuk unsur …", ["Pelaksana Teknis", "Pelaksana Kewilayahan", "Sekretariat Desa", "Lembaga Kemasyarakatan Desa"], 2, "Kaur TU & Umum, Kaur Keuangan, dan Kaur Perencanaan berada di bawah Sekretariat Desa."],
    ["Kepala Seksi Pemerintahan termasuk unsur …", ["Sekretariat Desa", "Pelaksana Teknis", "Pelaksana Kewilayahan", "BPD"], 1, "Para Kasi (Pemerintahan, Kesejahteraan, Pelayanan) adalah Pelaksana Teknis."],
    ["Peraturan yang mengatur susunan organisasi dan tata kerja pemerintah desa adalah …", ["Permendagri No. 84 Tahun 2015", "Permendagri No. 20 Tahun 2018", "Permendagri No. 47 Tahun 2016", "Permendagri No. 114 Tahun 2014"], 0, "Permendagri 84/2015 mengatur SOTK. Permendagri 20/2018: keuangan desa; 47/2016: administrasi desa; 114/2014: pembangunan desa."],
    ["Perangkat desa yang bertugas menyusun RPJMDes dan RKPDes adalah …", ["Kaur Keuangan", "Kaur Perencanaan", "Kasi Pelayanan", "Kepala Dusun"], 1, "Kaur Perencanaan mengoordinasikan urusan perencanaan, termasuk penyusunan RPJMDes dan RKPDes."],
    ["Perangkat desa bertanggung jawab kepada …", ["Camat", "BPD", "Kepala Desa", "Bupati"], 2, "Perangkat desa adalah unsur pembantu Kades dan bertanggung jawab kepada Kades."],
    ["Jumlah paling banyak seksi dalam pelaksana teknis desa adalah …", ["2 seksi", "3 seksi", "4 seksi", "5 seksi"], 1, "Pelaksana teknis paling banyak 3 seksi: Pemerintahan, Kesejahteraan, Pelayanan."],
    ["Perangkat desa yang bertugas mengelola arsip, ekspedisi surat, dan inventarisasi aset desa adalah …", ["Kaur Tata Usaha dan Umum", "Kaur Perencanaan", "Kasi Kesejahteraan", "Kepala Dusun"], 0, "Ketatausahaan, arsip, ekspedisi, dan inventaris aset adalah tugas Kaur Tata Usaha dan Umum."]
  ]
});
