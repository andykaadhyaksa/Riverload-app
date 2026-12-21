# DESIGN.md: RiverLoad

Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

Design Read: alat kerja teknis untuk analis lingkungan dan konsultan AMDAL, bahasa visual "buku lapangan hidrologi", dibaca berjam-jam di laptop dan sesekali di HP di lapangan.

## Identitas

Motif satu-satunya: **alur**, garis sungai tipis dengan satu titik simpul. Ia muncul di tiga tempat dan hanya di sana: garis di bawah judul halaman, penghubung antar langkah wizard, dan kontur samar di panel hero Beranda. Alasan: produk ini tentang aliran dan beban di sepanjang sungai, jadi motifnya adalah sungai itu sendiri, bukan hiasan umum. Tidak ada gradien halaman, blur kaca, grid latar, atau glow.

Satu aksen sengaja: **amber banjir**. Dipakai hanya untuk titik simpul pada motif alur dan penanda langkah aktif. Warna status (hijau memenuhi, merah melampaui) adalah warna semantik, bukan aksen.

## Warna (2 inti + 1 aksen + netral)

| Peran | Terang | Gelap |
|---|---|---|
| Tinta (teks utama) | #10202c | #e8f1f5 |
| Teks sekunder | #3d505e | #bccdd8 |
| Teks redam (min 4,5:1 di semua latar) | #566a78 | #93a9b8 |
| Dasar halaman (sedimen) | #f3f5f1 | #0b1a24 |
| Permukaan | #ffffff | #11242f |
| Garis | #d4dad6 | #26404f |
| Biru sungai (inti 1, aksi utama) | #1b5a8c | #7db4e0 |
| Teal air (inti 2, data dan penanda aktif) | #0a6f6b | #5cc7c0 |
| Amber banjir (aksen) | #a85a0a | #f0a04b |
| Memenuhi / Melampaui / Perhatian | #1f7a4d / #b3261e / #8f5410 | #62c58f / #f08a80 / #e3ad5e |

Alasan palet: biru dan teal datang dari logo; dasar sedimen hijau-abu membedakannya dari abu dingin bawaan; amber dipilih karena kontras alami terhadap biru dan dekat dengan makna "peringatan banjir".

## Tipografi

- Judul: **Bricolage Grotesque** 600 sampai 700. Grotesque berkarakter, dipilih agar judul punya suara sendiri tanpa terlihat dekoratif.
- Teks, antarmuka, dan tabel: **IBM Plex Sans** 400 sampai 700. Dirancang untuk antarmuka teknis, angka berlebar tetap (kolom desimal tetap lurus), tetap terbaca pada 12 px.
- Inter tetap dimuat hanya sebagai cadangan glyph (subskrip, ≤, ≥).
- Skala: 12 / 13 / 14 / 16 / 20 / 28 / 44. Teks tidak pernah di bawah 12 px. Label memakai huruf kecil biasa, huruf besar hanya untuk singkatan (BPM, BPA, DO).

## Bentuk dan tinggi

- Radius: 4 (isian, chip), 8 (tombol, kartu), 14 (panel hero). Tidak ada bentuk pil.
- Bayangan hanya untuk menu, dialog, dan toast. Kartu datar dengan garis 1 px.
- Target sentuh 44 px pada layar sentuh; desktop boleh 36 px.

## Gerak (MOTION 2)

Tiga momen saja, semuanya berhenti di bawah `prefers-reduced-motion`:
1. Halaman masuk: pudar dan naik 8 px, 180 ms.
2. Pindah langkah wizard: geser 12 px, 200 ms; garis penghubung terisi saat langkah selesai.
3. Menu dan toast: 120 ms.

Tidak ada animasi berulang.

## Ikon

Set garis kustom `RLI` (24 px, goresan 1,75). Tidak ada emoji di antarmuka.

## Aturan isi

Tidak ada angka, testimoni, atau klaim karangan. Nilai contoh diberi label "Contoh" yang terlihat.
