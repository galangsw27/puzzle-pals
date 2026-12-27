# Handover untuk Muse

## Tujuan

Bangun ulang `Puzzle Pals` sebagai WEB PWA orisinal yang mengambil pola gameplay dari bekids Puzzle, bukan menyalin aset, logo, nama, audio, atau kode.

Bahasa UI: Indonesia.
Target: anak usia 3 sampai 7 tahun dan orang tua.
Output: PWA installable, offline-capable, mobile-first.

## Referensi gameplay yang sudah dikonfirmasi

APK referensi: bekids Puzzle, package `com.bekids.gogopuzzle`, version `2.6.7`.

Store description menyebut 9 mode puzzle:

- Part-by-part
- Dino jigsaw
- Shape match
- Stickers
- Jigsaw puzzle
- Match up
- Spinner
- Turn-it
- Spot the difference

Screenshot store menunjukkan arah visual:

- landscape 16:9
- ilustrasi anak penuh warna, rounded, outline tebal
- banner merah berbentuk pita di bagian atas
- background scene penuh, bukan dashboard kartu putih
- gameplay utama berupa satu scene besar
- interaksi sentuh langsung dengan objek
- puzzle jigsaw, shape matching, dan scene interaktif

File screenshot referensi hanya berada di temp lokal, tidak dimasukkan ke zip:
`C:\Users\Galang Satria Wibawa\AppData\Local\Temp\opencode\bekids_shots\sheet.png`

APK referensi juga tidak dimasukkan ke zip.

## Kondisi file sekarang

Sudah ada:

- `index.html`: shell PWA baru, home dan dua game screen.
- `styles.css`: style lama paper-cut masih tersisa dan perlu disesuaikan ke visual landscape kids game.
- `app.js`: logic versi lama untuk `Susun Jigsaw` dan `Cari Pasangan`; belum cocok dengan shell baru.
- `assets/fox.svg`, `assets/rocket.svg`, `assets/fish.svg`: aset orisinal.
- `assets/fredoka-latin.woff2`: font lokal.
- `vendor/three.module.min.js`: Three.js lokal.
- `manifest.webmanifest`, `sw.js`, icons PNG/SVG.
- `README.md`: catatan versi awal.

## Pekerjaan utama untuk Muse

1. Ganti logic `app.js` agar cocok dengan ID baru di `index.html`.
2. Bangun dua mini-game saja:
   - `Susun Jigsaw`: scene Three.js, potongan gambar 3D atau plane bertekstur, drag/tap ke slot, snap saat benar, hint.
   - `Cocokkan Bentuk`: scene Three.js dengan objek 3D warna-warni dan lubang bayangan, drag/tap ke target, snap saat benar, hint.
3. Gunakan Three.js lokal dari `./vendor/three.module.min.js`. Jangan pakai CDN supaya offline tetap jalan.
4. Load aset lokal `./assets/*.svg` sebagai texture atau gunakan SVG sebagai material.
5. Pertahankan aksesibilitas:
   - setiap canvas punya label dan status live.
   - semua kontrol HTML native button.
   - tap target minimum 44 px.
   - keyboard alternative untuk memilih objek lalu target.
   - `prefers-reduced-motion` mematikan shake/confetti berlebihan.
6. Tambahkan game feel ringan:
   - easing saat objek bergerak.
   - squash/pop visual saat snap.
   - bunyi benar/salah optional.
   - confetti hanya saat selesai.
   - jangan memakai camera shake besar untuk anak kecil.
7. Pastikan PWA:
   - service worker cache semua file lokal yang dipakai.
   - manifest menunjuk icon 192 dan 512.
   - tidak ada request runtime ke CDN.
8. Hapus semua referensi logic lama `matching`, `jigsaw` yang tidak dipakai setelah migrasi.
9. Uji desktop dan mobile:
   - home, masuk game, ganti level, hint, reset, win dialog, parent gate.
   - viewport 390 x 844 tanpa horizontal overflow.
   - reload offline setelah service worker aktif.
   - tidak ada error console.

## Catatan desain

Jangan membuat clone screenshot. Ambil grammar visual saja:

- scene besar memenuhi viewport
- warna cerah dan ramah anak
- objek besar mudah disentuh
- banner/pill judul seperti game edukasi anak
- feedback jelas setelah setiap aksi
- home lebih dekat ke pemilih tema/game, bukan dashboard SaaS

Palet aset orisinal saat ini:

- sky `#63CCFF`
- cream `#FFF4E0`
- ink `#2A2A4A`
- coral `#FF5A5F`
- yellow `#FFD23F`
- teal `#167A6E`

## Skills yang sudah ditemukan

Skill lokal terpasang:

- `game-feel`
- `puzzle`

Skill registry yang relevan:

- Three.js game development
- Three.js scene setup
- Three.js materials and lighting
- web-game-playtest
- game UI/UX
- create game assets

Skill search command:

```powershell
npx skills find "three.js game development"
npx skills find "game dev"
```

## Prompt siap lempar ke Muse

> Lanjutkan project `puzzle-pals-pwa` dari `HANDOVER.md`. Jangan mulai ulang dari nol. Migrasikan app ke gameplay Three.js lokal, bukan DOM card lama. Sesuaikan `app.js` dengan `index.html`: hanya dua game, `Susun Jigsaw` dan `Cocokkan Bentuk`. Gunakan aset SVG lokal orisinal dan `vendor/three.module.min.js`, tanpa CDN. Buat scene landscape kids-game dengan objek besar, drag/tap, snap, hint, win dialog, progress bintang, parent gate, offline service worker, keyboard fallback, reduced motion, dan mobile tanpa overflow. Setelah selesai jalankan browser test untuk semua tombol, win flow kedua game, offline reload, mobile 390 x 844, serta cek console error. Jangan masukkan APK atau aset bekids ke hasil akhir.

## Catatan v2 (2026-12-26)

Galang mengirim screenshot bekids asli dan meminta tampilannya ditiru, 6 game x 10 level, loading screen dino saat web dibuka + loading transisi tiap masuk game/level. Hasil v2:

- Grammar visual ditiru (home kartu besar-kecil bg pastel pelangi, pill Orang Tua, progress x/10, level select frame oranye + gembok kuning + pill judul oranye, scene penuh, back oranye bulat, reset kanan atas, tray kanan jigsaw, tray pill kuning bawah match up) — tanpa menyalin aset/karakter/logo/nama bekids. Semua artwork SVG prosedural orisinal di `app.js`.
- 6 game x 10 level terkunci berurutan: Susun Jigsaw, Cocokkan Bentuk, Susun Bagian (10 hewan), Cari Jalan, Sudoku Hewan 4x4, Putar Gambar. Progres + bintang di localStorage `puzzle-pals-v2`.
- Loading awal dino 3D prosedural (primitif Three.js lokal, berputar/mantul) + progress bar, minimal ~1 detik; transisi masuk level ~600ms dengan nama game/level. Aset 3D eksternal gratis tidak dipakai: unduhan Kenney dari VM terblokir (403) dan lisensi model contoh three.js tidak jelas CC0 — lihat `CREDITS.md`.
- PWA offline, service worker cache `puzzle-pals-v4`, tanpa CDN. Test headless Chromium 42/42 PASS (loading, home 6 kartu, level select + kunci, win flow level 1 keenam game, level 2 terbuka, parent gate, mobile 390x844, offline reload, tanpa error console/request eksternal). Screenshot di `workspace/puzzle-pals-screenshots-v2/`.

## Catatan v3 (2026-12-27)

Bagian di atas adalah riwayat; kondisi terbaru ada di `README.md`. Ringkasnya: semua ilustrasi digambar ulang (`art.js`), layout ditata ulang untuk tablet dan HP, dan bug keenam game diperbaiki. SVG lama di `assets/` dihapus karena tidak dipakai. Cache service worker sekarang `puzzle-pals-v5`.

## Catatan v4 (2026-12-27)

Semua SVG diganti gambar 3D hasil render (`assets/`, sumbernya di `tools/assets/`). Dino loading sekarang animasi WebP, jadi Three.js dihapus dan total unduhan tidak bertambah besar. Cache service worker: `puzzle-pals-v6`.
