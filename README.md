# Puzzle Pals PWA

Dua mini-game puzzle 3D orisinal untuk anak usia 3–7 tahun, UI bahasa Indonesia, mobile-first dan bisa offline. Semua gambar adalah SVG orisinal lokal, scene dibangun dengan Three.js lokal (`vendor/three.module.min.js`) — tidak ada request runtime ke CDN.

## Jalankan lokal

Service worker butuh HTTP/HTTPS, bukan `file://`.

```bash
cd puzzle-pals
python3 -m http.server 8080
```

Buka `http://localhost:8080`. Di Chrome/Edge desktop atau Android, tombol pasang aplikasi (atau menu browser) memasang PWA.

## Fitur

- **Susun Jigsaw** — scene Three.js, potongan plane/box bertekstur SVG lokal (rubah, roket, ikan), ukuran 2x2, 3x3, 4x4. Seret potongan ke papan atau sentuh potongan lalu sentuh tempatnya; snap + squash/pop saat benar, petunjuk menampilkan gambar samar dan denyut tempat tujuan.
- **Cocokkan Bentuk** — objek 3D warna-warni (lingkaran, segitiga, persegi, bintang, hati, segi enam; 4–6 bentuk) diseret/disentuh ke lubang bayangannya; petunjuk membuat lubang yang benar berdenyut.
- Tombol **Ulang** di tiap game, dialog menang dengan rating 1–3 bintang + confetti (hanya saat selesai), progres bintang tersimpan di `localStorage`.
- Parent gate matematika sederhana sebelum pengaturan orang tua (suara nyala/mati, reset progres).
- Suara benar/salah/menang sintetis Web Audio, tanpa file audio.
- Aksesibilitas: canvas berlabel + status `aria-live`, semua kontrol tombol HTML native dengan tap target ≥ 44px, alternatif keyboard (fokus ke canvas, panah memilih potongan lalu tempat, Enter memasang, Esc batal), `prefers-reduced-motion` mematikan confetti dan animasi berlebihan.
- PWA offline: service worker meng-cache seluruh app shell termasuk Three.js, font, aset SVG, dan ikon; manifest dengan ikon 192 dan 512.

## Struktur

- `index.html` — shell PWA: home pemilih game, dua layar game, dialog menang/parent gate/pengaturan.
- `styles.css` — visual landscape kids game (scene langit-rumput, banner pill, tombol chunky).
- `app.js` — engine drag/tap/keyboard bersama, dua mini-game Three.js, progres, suara, dialog, registrasi service worker.
- `vendor/three.module.min.js` — Three.js lokal.
- `assets/` — SVG orisinal (fox, rocket, fish) + font Fredoka lokal.
- `sw.js` — cache offline app shell.
- `manifest.webmanifest`, `icons/` — metadata dan ikon PWA.
- `HANDOVER.md` — brief awal project.

## Catatan desain

Scene besar memenuhi viewport, warna cerah ramah anak (sky `#63CCFF`, cream `#FFF4E0`, ink `#2A2A4A`, coral `#FF5A5F`, yellow `#FFD23F`, teal `#167A6E`), objek besar mudah disentuh, feedback jelas setelah setiap aksi, tanpa camera shake besar.
