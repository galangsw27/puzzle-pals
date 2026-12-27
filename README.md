# Puzzle Pals PWA

Enam mini-game puzzle orisinal untuk anak usia 3–7 tahun, UI bahasa Indonesia, mobile-first dan bisa offline. Tiap game punya **10 level** yang terbuka berurutan. Bintang dan progres tersimpan di `localStorage`.

Semua gambar dirender dari model 3D orisinal yang dibangun lewat kode (Blender) di `tools/assets/`. Tidak ada aset, logo, atau artwork dari aplikasi lain, dan tidak ada request ke CDN. Lihat `CREDITS.md`.

## Enam game

1. **Susun Bagian**: pasang bagian tubuh ke bayangannya. 10 hewan dengan bagian masing-masing.
2. **Cari Jalan**: bebas berjalan petak demi petak ke bintang dan menghindari rintangan. Grid 4×4 sampai 6×6.
3. **Cocokkan Bentuk**: 3–6 bentuk di enam latar.
4. **Sudoku Hewan**: grid 4×4, 3 sampai 12 kotak kosong. Setiap soal dijamin punya satu jawaban.
5. **Putar Gambar**: putar potongan sampai pas. Potongan yang benar terkunci. Grid 2×2 sampai 4×4.
6. **Susun Jigsaw**: potongan saling mengunci, dengan tombol Gambar. Grid 2×2 sampai 4×4.

## Fitur

- Tombol Petunjuk di semua game. Salah + petunjuk: 0–1 = 3 bintang, 2–4 = 2 bintang, selebihnya 1.
- Seret, sentuh-lalu-sentuh, dan keyboard. Di Cari Jalan bisa pakai tombol panah.
- Koleksi 15 stiker, satu stiker tiap 12 bintang.
- Area orang tua di balik soal perkalian: suara dan hapus progres (dengan konfirmasi).
- Layout untuk tablet, HP tegak, dan HP mendatar. `prefers-reduced-motion` dihormati.

## Jalankan lokal

Service worker butuh HTTP/HTTPS, bukan `file://`.

```powershell
cd puzzle-pals
python -m http.server 8080
```

Buka `http://localhost:8080`. Di Chrome/Edge desktop atau Android, menu pasang aplikasi (atau tombol "Pasang" saat tersedia) memasang PWA.

## Struktur

- `index.html` kerangka layar dan dialog.
- `styles.css` tampilan.
- `app.js` navigasi, progres, suara, dan logika enam game.
- `art.js` menghubungkan game dengan file gambar.
- `assets/` gambar WebP (sekitar 1,7 MB) dan font Fredoka.
  - `scene/` 12 pemandangan jigsaw, `back/` 6 latar, `face/` 15 wajah, `hero/` 10 tokoh, `part/` bagian hewan
  - `shape/`, `hole/`, `tile/`, `card/`, `ui/`, `thumb/`
- `icons/` ikon aplikasi.
- `tools/assets/` model 3D dan skrip render. Tidak dibutuhkan saat game berjalan.
- `sw.js` cache offline. **Naikkan nomor `CACHE` setiap rilis**, kalau tidak pemain lama tetap mendapat versi lama.

## Mengubah atau menambah gambar

```
pip install bpy pillow            # Python 3.13
python tools/assets/build.py                # render semua, sekitar 1 jam di CPU 2 inti
python tools/assets/build.py scene/fox      # atau satu gambar saja
python tools/assets/pack.py                 # thumbnail, ikon, dan daftar cache
```

`pack.py` memakai hasil render dari folder `PP_OUT` (bawaan `/tmp/puzzle-pals-render`), jadi jalankan `build.py` penuh minimal sekali di komputer itu.
