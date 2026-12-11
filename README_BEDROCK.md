# Ghaizers Bedrock

Fork khusus **Minecraft Bedrock Edition** dari Ghaizers 2.0. Semua pemrosesan tetap 100% di browser.

## Yang didukung
- Input: `.mcpack`, `.mcaddon`, `.zip`. Output: `.mcpack` (atau `.mcaddon` jika input `.mcaddon`).
- PNG lossless (palette + adaptive filter + Size Guard), OGG safe strip, `.lang`, JSON.
- JSON Bedrock yang berisi komentar / BOM di-minify di level teks (tidak di-parse ulang).
- Dikunci (hanya dikompres ulang, ukuran tidak diubah): texture animasi `flipbook_textures.json`,
  texture set PBR (`*.texture_set.json`, `_mer`, `_normal`, `_heightmap`), `textures/ui`, `font`, `particles`, atlas,
  `environment`, `particle`, `colormap`, `map`, dan `pack_icon.png`.
- `manifest.json`, `terrain_texture.json`, `item_texture.json`, `flipbook_textures.json`, `sounds*.json`,
  dan `ui/*.json` hanya di-minify, tidak diubah isinya.

## Belum / perlu diuji
- Pack bersarang (`.mcpack` di dalam `.mcaddon`) belum dibuka.
- Aturan power-of-two dan resolusi perlu dites di pack Bedrock asli (blok, entity, item).
- Deteksi warna tunggal (1x1) dimatikan di semua preset sampai terbukti aman di Bedrock.

## Perbaikan hasil audit (v1.1)
- Decoder PNG: output inflate dibatasi sebesar ukuran yang diharapkan dari IHDR (anti "zlib bomb"); batas piksel 4096x4096, lebih besar dibiarkan asli.
- Worker: jumlah otomatis lebih hemat di HP (RAM <= 4 GB: 2 worker), antrean lebih pendek.
- Icon: di-reset saat pack baru dimuat, selalu dikonversi ke PNG 256x256 (crop tengah), error ditangani.
- .mcaddon multi-pack: kunci flipbook/PBR dan override icon diterapkan per pack.
- JSON: deep-clean/sort dilewati bila ada key ganda. Analyzer: JSON berkomentar/BOM tidak lagi dianggap rusak; duplikat dihitung dari isi (CRC), bukan nama.
- .properties/.lang: spasi dalam nilai tidak lagi di-trim.
- JSON-LD di Layout.astro: karakter "<" di-escape.
- Belum dikerjakan: update dependensi (jalankan `npm audit` dan `npm update`, lalu uji `npm run build`).

## v1.2 — Analisis memori & Pack Doctor
- `src/lib/packInsight.js` (baru, murni, bisa diuji di Node): ukuran tekstur PNG/TGA/JPEG, ringkasan memori per folder, status batas Microsoft, dan Pack Doctor.
- Memori tekstur = piksel × 4 byte (rumus MCTools Microsoft). Inilah yang memengaruhi lag/FPS, bukan ukuran file.
- Pack Doctor memeriksa: manifest.json (format_version, uuid, version, modules), pack_icon.png, texture yang dirujuk `terrain_texture.json` / `item_texture.json`, tinggi animasi flipbook (kelipatan lebar), map PBR di texture set, TGA yang tidak terbaca, dan ukuran non power-of-two di blocks/items/entity.
- Catatan: temuan "tidak ada di pack ini" bisa jadi sengaja (pack mengandalkan texture bawaan game).
- Hasil optimasi menampilkan memori sebelum → sesudah dan waktu per tahap.
