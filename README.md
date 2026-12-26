# Puzzle Pals PWA

Enam mini-game puzzle orisinal untuk anak usia 3–7 tahun, UI bahasa Indonesia, mobile-first dan bisa offline. Masing-masing game punya **10 level** yang terbuka berurutan, dengan bintang dan progres tersimpan di `localStorage`.

Semua gambar adalah SVG prosedural orisinal di dalam kode. Dino di loading screen adalah model 3D prosedural dari primitif Three.js lokal (`vendor/three.module.min.js`). Tidak ada aset, logo, atau artwork dari aplikasi lain, dan tidak ada request runtime ke CDN. Lihat `CREDITS.md`.

## Enam game

1. **Susun Jigsaw** — papan frame oranye, gambar panduan abu-abu, nampan potongan di kanan, tombol Gambar + Petunjuk. 10 gambar, grid 2×2 sampai 4×4.
2. **Cocokkan Bentuk** — scene hutan/pantai/taman/peternakan/salju/laut, lubang bayangan bentuk, nampan pill kuning di bawah. 3–6 bentuk.
3. **Susun Bagian** — siluet hewan besar, seret bagian tubuh (ekor, kaki, badan, sayap/tangan, kepala) sampai utuh. 10 hewan: dino, rubah, ikan, burung, kucing, kelinci, sapi, gajah, kura-kura, kupu-kupu.
4. **Cari Jalan** — berjalan petak demi petak dari rumah ke bintang menghindari rintangan. Grid 4×4 sampai 6×6.
5. **Sudoku Hewan** — grid 4×4 wajah hewan; tiap baris, kolom, dan blok 2×2 harus beda semua. Sel kosong bertambah tiap level.
6. **Putar Gambar** — sentuh potongan untuk memutarnya 90° sampai gambar utuh. Grid 2×2 sampai 4×4.

## Fitur

- Loading screen dino 3D saat web dibuka, dan loading transisi singkat setiap masuk level.
- Home carousel kartu besar-kecil di latar pastel pelangi, pill Orang Tua, total bintang, dan Koleksi.
- Level select frame oranye dengan gembok, centang selesai, dan bintang per level.
- Drag, tap-pilih-lalu-target, dan keyboard (tombol native) untuk game seret.
- Suara sintetis Web Audio, parent gate matematika (suara on/off + reset progres).
- PWA offline lewat service worker, manifest dengan ikon 192 dan 512, `prefers-reduced-motion` dihormati.

## Jalankan lokal

Service worker butuh HTTP/HTTPS, bukan `file://`.

```powershell
cd puzzle-pals
python -m http.server 8080
```

Buka `http://localhost:8080`. Di Chrome/Edge desktop atau Android, menu pasang aplikasi (atau tombol "Pasang" saat tersedia) memasang PWA.

## Struktur

- `index.html` markup shell: loading, home, level select, game, dialog.
- `styles.css` tampilan pastel pelangi, kartu, frame level, scene game.
- `app.js` artwork SVG prosedural, enam game, progres, suara, dino loading 3D.
- `sw.js` cache app shell (versi `puzzle-pals-v4`).
- `manifest.webmanifest` metadata PWA.
- `assets/` font Fredoka lokal + SVG v1 (rubah/roket/ikan).
- `vendor/three.module.min.js` Three.js lokal untuk dino loading.
- `icons/` ikon aplikasi.
