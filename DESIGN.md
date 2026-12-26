# RiverLoad v5.1, keputusan desain
Read: ruang kerja hitung untuk konsultan dan staf lingkungan. Dial: ENERGY 2 / RHYTHM 2 / MOTION 1.
- Kop sungai: kelas dan debit selalu terlihat karena semua hitungan bergantung padanya.
- Mistar beban (motif): BPA terhadap BPM, garis batas di 80% lebar; bentuk yang sama di Beranda, tabel, dan hasil.
- Langkah menampilkan isi (kelas, jumlah, status), bukan hanya nomor.
- Warna: bingkai #0b2f38, aksi #0b6470, kemarau #d08a1d, hujan #3f79cc. Hijau dan merah hanya untuk status.
- Huruf: Plus Jakarta Sans, dibuat untuk Jakarta; angka tabular agar kolom sejajar. Inter untuk glif yang tidak ada.
- Radius: 12 panel, 8 isian dan tombol. Bayangan hanya untuk menu, dialog, dan pesan.
- Gerak: hanya transisi hover dan model sungai (ada tombol Jeda).
- Lapisan: gaya v4.0 di @layer old, gaya v5 di #rl5-css tanpa layer.

## v5.2, keluaran QUAL2Kw
- Grafik langkah 4 meniru workbook QUAL2Kw 5.1 (latar biru muda, bidang hijau muda, legenda kuning, rata-rata hitam, min dan maks merah putus) atas permintaan pemilik, supaya bisa dibandingkan berdampingan. Warnanya sama di tema terang dan gelap.
- Teks sumbu dan nama kolom tetap bahasa Inggris seperti sumbernya; kontrol di sekitarnya bahasa Indonesia.
- Grafik dikelompokkan per proses, bukan satu lembar per grafik, supaya variabel yang terkait terlihat bersama.

## v5.3: grafik QUAL2Kw
Grafik langkah 4 meniru workbook QUAL2Kw 5.1 atas permintaan pemilik (warna latar, huruf Arial Narrow, judul miring, legenda kuning).
Blok info berkas dasar memakai warna tint aksen yang sudah ada.

## v6.3: input 4 skenario
Read: tabel kerja untuk konsultan yang menyalin angka dari laporan. Dial tetap ENERGY 2 / RHYTHM 2 / MOTION 1.
- Satu skenario tampil pada satu waktu, seperti tabel efluen per skenario di laporan, supaya jelas angka mana masuk ke mana.
- Contoh garis di tombol skenario sama dengan garis di grafik langkah 4, jadi input dan hasil mudah dihubungkan.
- Hanya sel yang bisa diisi yang berbentuk kotak. Angka otomatis tampil sebagai teks biasa.
- Nutrien dan pelengkap dilipat karena jarang diubah.

## v6.4: musim
- Tombol musim ada di atas semua langkah karena mengubah isian dan hasil di semuanya.
- Warna kemarau dan hujan sama dengan debit di kop sungai. Nama musim selalu ditulis, jadi tidak bergantung pada warna.

## v6.5: hasil 4 skenario
- Susunan grafik mengikuti laporan pemodelan pemilik, supaya keduanya bisa dibandingkan berdampingan.
- Warna skenario juga mengikuti laporan itu. Bentuk garis tetap berbeda, jadi skenario terbaca tanpa warna.
- Peta: biru sampai kuning memenuhi baku mutu, jingga ke merah melewatinya.

## v6.6, membaca angka di grafik
- Titik fokus langkah 4 adalah grafiknya. Kotak angka muncul di samping garis baca, bukan di atas garis data yang sedang dibaca.
- Isi kotak mengikuti urutan keputusan pengguna: di ruas mana, berapa angkanya, lalu melewati baku mutu atau tidak. Debit dan waktu tempuh paling bawah.
- Merah di kotak hanya untuk angka yang melewati baku mutu, dan selalu disertai tulisan.
- Contoh garis di kotak sama dengan garis di grafik (warna, tebal, putus-putus), jadi skenario tidak dibedakan dari warna saja.
- Grafik adalah kontrol geser (role slider): panah berpindah ruas dan pembaca layar menyebut angkanya.
- Tidak ada animasi. Kotak berpindah seketika karena angkanya yang dicari.

## v6.7, mulai dari nol
- Letaknya di kaki menu kiri bersama Riwayat proyek, terpisah dari menu kerja, karena jarang dipakai dan berdampak besar.
- Dialog menyebut apa yang dikosongkan dan apa yang tidak berubah, bukan pertanyaan "Anda yakin?".
- Merah hanya di tombol Kosongkan semua. Fokus awal di Batal.
- Pesan lama ditutup saat dialog muncul, karena di ponsel pesan itu menutupi tombol dialog.

## v6.8, impor hasil uji lewat AI
Read: alur kerja konsultan yang memindahkan data dari file klien ke hitungan. Dial tetap ENERGY 2 / RHYTHM 2 / MOTION 1.
- Empat langkah memakai tab langkah yang sama dengan Beban pencemar dan Simulasi, supaya tidak ada pola baru.
- Satu pertanyaan tampil pada satu waktu, karena jawabannya menentukan pertanyaan berikutnya. Jawaban sebelumnya tetap terlihat dan bisa diubah.
- Tidak ada pilihan otomatis bila calonnya lebih dari satu. Dugaan AI selalu ditulis sebagai dugaan, beserta alasannya.
- Titik fokus pratinjau adalah kolom Dipakai. Angka di file diletakkan tepat di sebelahnya supaya mudah dicocokkan.
- Merah untuk angka yang tidak dipakai sebelum diperiksa atau melewati baku mutu, jingga untuk yang perlu dilihat. Keduanya selalu disertai tulisan.
- Tombol "Ya, terapkan" berada sesudah tabel, jadi datanya dilewati dulu.

Gerbang antislop v6.8 (mode during, lingkup halaman Impor hasil uji)
- R-02 lolos: tanda pisah panjang 0 di aplikasi, prompt, dan catatan.
- R-03 lolos: 375 px, 4 langkah, 2 tema, tanpa luapan. Tabel menjadi baris bertumpuk.
- R-17, R-36, R-38 lolos: tidak ada data contoh di aplikasi. Contoh di prompt diberi nama "Contoh".
- R-25 lolos: semua teks di 4 langkah, 2 tema, minimal 4,5:1 (diukur).
- R-26, R-35 lolos: tiap tombol dijalankan di c23.js, termasuk salin, tempel, baca ulang, terapkan, dan urungkan.
- R-27 lolos: keadaan kosong, jawaban rusak, terpotong, dan tanpa sampel menyebut sebab dan langkah berikutnya.
- R-32, R-39 lolos: Tab, Spasi, dan panah berfungsi. Fokus tidak hilang setelah tampilan diperbarui.
- R-05, R-31 lolos: alasan susunan ditulis di atas.
- Blok lain tidak tersentuh: tidak ada gradien, kaca, bayangan, lencana, ilustrasi, atau animasi baru.

## v6.9, lebar dan kedalaman dari SandGIS
- Kotak yang terisi otomatis memakai rupa yang sama dengan Baku mutu (latar redup, tidak bisa diketik), supaya tidak dikira isian.
- Asal angka dan rentang tiap segmen ditulis di catatan bawah, supaya label pendek dan kotak tetap sejajar.
