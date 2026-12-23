# LC0 CHESS — panah Stockfish, persen, deteksi hasil & autoplay di chess.com / lichess.org

Ekstensi Chrome/Edge (Manifest V3) yang membaca posisi di papan **chess.com** dan **lichess.org**, menjalankan **Stockfish 19 Lite (WASM)** langsung di browser, lalu menggambar panah langkah terbaik di atas papan. Semua diproses lokal dan offline: tidak ada data yang dikirim ke server mana pun.

> **Catatan nama & mesin:** tampilan dan nama ekstensi adalah **LC0 CHESS**, sedangkan mesin yang dibundel tetap **Stockfish 19 Lite**. Label "Stockfish 19" di panel dipertahankan supaya jujur soal mesin yang dipakai.

> **Peringatan fair play:** fitur **Autoplay** memainkan langkah terbaik mesin langsung di papan. Gunakan hanya di papan analisis, latihan, atau melawan komputer/bot. Memakai bantuan mesin atau autoplay saat melawan pemain manusia di chess.com/lichess.org melanggar aturan fair play dan bisa menyebabkan akun diblokir.

## Fitur

- **Desain baru bertema merah tua**: panel marun gelap, aksen merah, logo dari ikon yang Anda sediakan (`assets/icon-source.jpg` → `icons/icon16/48/128.png`), dan ikon toolbar yang sama.
- **Panah langkah terbaik** di papan, mengikuti posisi, ukuran papan, scroll, dan orientasi (papan putih/hitam). Warna panah: merah tua (terbaik), crimson, wine.
- **Panah kuda berbentuk L**: langkah kuda digambar sebagai huruf L (kaki dua petak lebih dulu, lalu kaki satu petak) dengan siku miter, bukan garis diagonal lurus.
- **MultiPV 1–3 dengan persentase**: hingga tiga panah berwarna; setiap panah dan setiap baris panel menampilkan **peluang menang (%)** dari sudut pandang Putih (kurva logistik Lichess, `cp 0 → 50%`, `mate → 100% / 0%`). Bar evaluasi di panel juga menampilkan `% Putih` di kiri dan `% Hitam` di kanan.
- **Deteksi akhir permainan** — panel tidak lagi kosong saat permainan selesai:
  - **Checkmate** (skakmat) — dideteksi dari aturan papan, lengkap dengan pemenang dan skor `1-0` / `0-1`.
  - **Draw** — stalemate, insufficient material (raja vs raja, raja+benteng ringan, dua uskup sewarna), threefold repetition (dilacak dari posisi yang dilihat papan), fifty-move rule, draw agreement.
  - **Resignation / time out / game aborted** — dibaca dari tampilan situs (status lichess, modal/efek chess.com).
  - Banner hasil ("CHECKMATE", "WHITE WINS", "BLACK WINS", "DRAW"), evaluasi `1-0` / `0-1` / `½-½`, bar 0–100%, dan kotak PV berisi penjelasan hasil. Panah dan analisis dihentikan, tombol Analyze dinonaktifkan.
- **Autoplay**: mesin memainkan langkah terbaiknya langsung di papan, lalu otomatis menganalisis posisi berikutnya dan terus bermain. Cocok untuk melihat game melawan diri sendiri di papan analisis atau melatih varian melawan bot. Memakai pengaturan waktu/kedalaman yang sedang aktif.
- **Analisis otomatis** setiap posisi berubah, atau manual dengan tombol **Analyze**.
- **Mode waktu** (100–10000 ms) atau **mode kedalaman** (6–30 ply) — kedalaman bisa diatur di panel.
- **Panel mengambang** berisi status engine, banner hasil, evaluasi (dari sudut pandang Putih), bar persen, variasi utama dalam notasi SAN, baris MultiPV dengan persen + eval, FEN, dan pengaturan. Panel bisa digeser (drag pada judul) dan diciutkan; posisinya diingat.
- **Kontrol sisi yang jalan**: otomatis atau paksa Putih/Hitam. Bila otomatis tidak yakin, status menampilkan "(assumed)".
- **Toggle cepat**: klik ikon ekstensi di toolbar untuk menyembunyikan/menampilkan panel dan panah di tab tersebut (status tampil/sembunyi bersifat per tab, tidak memengaruhi tab lain).
- Pengaturan (mode, waktu/kedalaman, MultiPV, Auto, Arrows, Autoplay, sisi, posisi panel) disimpan di `chrome.storage.local` dan dipakai di semua tab.
- Situs yang didukung: `chess.com` (mis. Play vs Computer, Analysis, Puzzles) dan `lichess.org` (Analysis, TV, permainan).

## Instalasi

1. Buka `chrome://extensions` (Chrome) atau `edge://extensions` (Edge).
2. Aktifkan **Developer mode**.
3. Klik **Load unpacked** lalu pilih folder `E:\AI\chess-arrow-extension` (folder yang berisi `manifest.json`).
4. Buka `https://lichess.org/analysis` atau `https://www.chess.com/play/computer`. Panel **LC0 CHESS** muncul di kanan atas, Stockfish dimuat sebentar (status "Loading Stockfish 19…"), lalu panah muncul.

Tidak perlu build step atau `npm install`.

## Cara pakai

| Kontrol | Fungsi |
| --- | --- |
| **Auto** | Jika aktif, setiap perubahan posisi langsung dianalisis. Jika nonaktif, posisi baru menunggu tombol Analyze. |
| **Arrows** | Tampilkan/sembunyikan panah (dan label persennya) tanpa menghapus hasil analisis di panel. |
| **Autoplay** | Jika aktif, mesin memainkan langkah terbaiknya di papan setelah analisis selesai, lalu lanjut ke posisi berikutnya. Matikan untuk menghentikan. Tidak berjalan di posisi yang sudah berakhir (checkmate/draw). |
| **Analyze** | Jalankan ulang analisis untuk posisi sekarang (menjadi *Restart* saat engine sedang berpikir; nonaktif saat permainan berakhir). |
| **Mode** | *Time* (pencarian berdasarkan waktu) atau *Depth* (berdasarkan kedalaman). |
| **Time (ms) / Depth (plies)** | Nilai waktu (100–10000 ms) atau kedalaman (6–30). |
| **Engine lines** | MultiPV 1–3: jumlah panah, label persen di panah, dan baris variasi di panel. |
| **Side to move** | *Auto*, *White*, atau *Black* — paksa sisi yang dianalisis bila deteksi otomatis keliru. |
| **FEN** | Posisi yang dikirim ke engine (read-only) + tombol **Copy**. |
| Judul panel | Drag untuk memindahkan panel; tombol **–** untuk menciutkan/membuka. |
| Ikon ekstensi | Menyembunyikan atau menampilkan panel + panah di tab aktif. |

### Autoplay: di mana berfungsi

- **lichess.org/analysis** (papan analisis): autoplay memanggil controller analisis lichess (`playUci`) di world halaman lewat service worker (`chrome.scripting.executeScript`), karena papan lichess (chessground) menolak event mouse sintetis. Engine akan memainkan kedua sisi, sehingga papan berubah menjadi permainan mesin vs mesin.
- **chess.com** (Play vs Computer, papan permainan): autoplay mengirim rangkaian event pointer/mouse ke petak asal lalu petak tujuan; bidak bergerak dan bot membalas, lalu mesin melanjutkan. Promosi memilih bidak pada dialog promosi chess.com.
- Di halaman permainan langsung/tontonan lichess (mis. `/tv`, game live) controller analisis tidak tersedia untuk publik, jadi autoplay akan menampilkan pesan **"Autoplay: … not available"** di status. Gunakan papan analisis untuk autoplay di lichess.

> Autoplay di chess.com memakai klik sintetis; bila papan belum siap, ekstensi mencoba ulang satu kali. Bila tetap gagal, status menampilkan "Autoplay: move … was not applied by the board".

## Cara kerja

1. **`src/adapters.js`** membaca papan langsung dari DOM:
   - **lichess**: elemen `cg-board piece`, kelas `orientation-white/black`, highlight `square.last-move`, jam aktif `.rclock.running`, status hasil `.game__meta .status/.result` dll.
   - **chess.com**: `wc-chess-board .piece` dengan kelas `square-<file><rank>`, `.highlight`, kelas `.flipped`, jam aktif `.clock-player-turn`, daftar langkah `.node.selected[data-ply]`, modal hasil `.game-over-modal-*`, efek `.animated-effect` (mis. `resignwhite`), baris hasil `.game-result`.
   - FEN disusun dari posisi bidak. Sisi yang jalan ditentukan berurutan: override manual → jam aktif → highlight langkah terakhir → daftar langkah → default Putih.
   - Hak castling disimpulkan dari raja & benteng di petak awalnya; target en-passant dari dorongan ganda bidak yang terakhir bergerak (hanya bila lawan yang bergerak).
   - **`parseOutcome()`** mengubah teks status situs ("White resigned", "Checkmate • Black is victorious", "Draw agreed", "Time out • …", "resignwhite" + `0-1`, dll.) menjadi `{type, winner, terminal}`.
2. **`src/chess.js`** adalah implementasi aturan catur (pembangkitan langkah legal, castling, en passant, promosi, SAN) plus:
   - `getOutcome(fen)` → checkmate / stalemate / fifty-move / insufficient-material (termasuk dua uskup sewarna).
   - `winPercent(score)` → peluang menang 0–100 dari skor cp/mate.
   - `positionKey(fen)` → identitas posisi tanpa penghitung langkah untuk pelacakan repetisi.
3. **`src/content.js`** memantau papan (polling + `MutationObserver` + event scroll/resize), melacak repetisi posisi, menentukan hasil akhir (aturan papan → repetisi → status situs), mengatur autoplay, dan meneruskan permintaan analisis. Bila posisi terminal, pencarian dihentikan dan panel menampilkan hasil.
4. **`src/engine-frame.html` + `src/engine-frame.js`** adalah iframe tersembunyi milik ekstensi yang menjalankan worker Stockfish. Skrip engine dibaca lalu dijalankan dari blob URL (Chrome menolak worker langsung dari `chrome-extension://` pada iframe yang tertanam di halaman web), dan Stockfish menemukan file `.wasm` lewat hash URL. Komunikasi dengan content script memakai `postMessage`. Permintaan baru saat engine masih berpikir akan menghentikan pencarian lama (`stop`) lalu menjalankan yang terbaru. Jika Stockfish mati mendadak (mis. crash), panel menampilkan alasannya dan analisis berikutnya memulai ulang engine.
5. **`src/overlay.js`** menggambar panah sebagai SVG di shadow DOM (`position: fixed`, `pointer-events: none`) sehingga tidak mengganggu klik di papan dan tidak terpengaruh CSS situs. Panah kuda memakai polygon L 9 titik; label persen berupa pil teks di dekat petak tujuan (ditumpuk bila beberapa panah menuju petak yang sama).
6. **`src/panel.js`** merender panel di shadow DOM dengan tema merah tua, logo, banner hasil, bar persen, baris MultiPV (persen + eval + variasi), dan pengaturan.
7. **`src/background.js`** (service worker) menangani toggle toolbar dan menjalankan `playUci` lichess di main world untuk autoplay.

## Batasan

- Ekstensi hanya dapat melihat posisi yang tampil di papan; riwayat permainan tidak dibaca. Karena itu hak castling dan target en-passant **disimpulkan** dari papan. Castling yang haknya sudah hilang tetapi raja & benteng kembali ke petak awal bisa keliru dianggap masih boleh.
- Nomor langkah dan halfmove clock di FEN selalu `0 1` karena tidak tersedia dari papan. Ini tidak memengaruhi analisis, tetapi aturan **fifty-move** tidak bisa dipicu dari papan saja (hanya dari status situs).
- **Threefold repetition** dilacak dari posisi yang terlihat sejak halaman dibuka/ekstensi aktif; riwayat sebelum ekstensi berjalan tidak diketahui. Navigasi mundur di papan analisis memotong riwayat (tidak dihitung ganda), dan langkah bidak/kaptur mereset hitungan.
- **Insufficient material** dan **checkmate/stalemate** selalu akurat karena dihitung dari posisi papan.
- Deteksi sisi yang jalan bisa "(assumed)" pada posisi awal atau saat highlight tidak ada dan jam tidak tampil; gunakan **Side to move** untuk memaksa.
- Bila lawan/orang lain menggerakkan bidak saat Auto aktif, engine menganalisis posisi baru; pada permainan berjam cepat hal ini bisa memperlambat permainan.
- **Autoplay** di lichess hanya berfungsi di papan analisis (bukan game live/TV). Di chess.com autoplay memakai event mouse sintetis; papan yang menolak event sintetis atau dialog promosi non-standar bisa membuat autoplay gagal (status akan memberi tahu).
- Persentase adalah **peluang menang model**, bukan evaluasi resmi; skor cp besar bisa menampilkan 100% setelah pembulatan.
- Hanya untuk papan 8×8 standar (varian seperti Chess960 tidak didukung).
- Perubahan struktur DOM chess.com/lichess.org di masa depan bisa membuat adapter perlu diperbarui.
- Engine yang dibundel adalah **Stockfish 19 Lite single-threaded** (WASM ±1,8 MB); kekuatan/throughput lebih rendah daripada Stockfish native, tetapi cukup kuat untuk analisis praktis.
- Izin ekstensi: `storage` (menyimpan pengaturan), `activeTab` (toggle lewat toolbar), `scripting` (menjalankan `playUci` lichess di main world untuk autoplay), dan akses host hanya ke `chess.com` dan `lichess.org`.

## Struktur proyek

```
manifest.json                 Manifest MV3 ("LC0 CHESS", v2.0.0)
assets/icon-source.jpg        Gambar ikon dari pengguna (sumber icon16/48/128.png)
icons/                        Ikon 16/48/128 px (dibuat oleh tools/make-icons.ps1)
src/chess.js                  Aturan catur, FEN, SAN, outcome, winPercent, positionKey
src/adapters.js               Ekstraksi papan + status hasil lichess/chess.com → FEN/outcome
src/overlay.js                Lapisan panah SVG (merah tua, panah kuda L, label persen)
src/panel.js                  Panel kontrol (shadow DOM, tema merah tua, logo)
src/content.js                Orkestrasi: tick loop, state, outcome, repetisi, autoplay, view model
src/engine-frame.html/.js     Iframe ekstensi + bridge worker Stockfish
src/background.js             Service worker: toggle panel + playUci lichess (scripting)
vendor/stockfish/             Stockfish 19 Lite WASM + COPYING.txt (GPLv3)
tests/                        Unit test (node:test) + uji integrasi engine
dev/                          Driver CDP dan uji end-to-end di browser asli
tools/make-icons.ps1          Generator ikon PNG dari assets/icon-source.jpg (System.Drawing)
```

## Pengujian

Butuh Node.js 20+ (diuji dengan Node 24) dan Chrome/Edge terpasang. Ikon bisa dibuat ulang dengan `npm run icons` (PowerShell + System.Drawing, tanpa dependensi tambahan).

```powershell
# Unit test: aturan catur (perft), SAN, outcome & winPercent, FEN adapter,
# parseOutcome situs, geometri panah kuda L, dan penerimaan FEN oleh Stockfish asli
npm test

# Uji end-to-end (membuka Chrome ber-jendela dengan ekstensi di-load, butuh internet):
npm run test:e2e
# atau satu per satu:
node dev/e2e-live.mjs lichess|tv|chesscom|all   # lichess analysis, lichess TV, chess.com + main 1.e4
node dev/check-flip.mjs                          # putar papan lichess: FEN tetap, panah berputar 180°
node dev/e2e-features.mjs                        # branding/ikon/tema, MultiPV + persen, Arrows, toggle toolbar,
                                                 # Auto off + Analyze, Depth, override sisi, persistensi, crash recovery,
                                                 # checkmate/threefold/insufficient material, panah kuda L,
                                                 # Autoplay lichess + chess.com
```

`dev/cdp.mjs` adalah driver Chrome DevTools Protocol kecil tanpa dependensi. Uji E2E memakai Chrome ber-jendela (mode headless terblokir Cloudflare di kedua situs) dan profil sementara yang dihapus setelah selesai. Tangkapan layar disimpan di `%TEMP%` (`SHOT_DIR` bisa diubah lewat environment variable).

## Lisensi & pihak ketiga

- **Stockfish 19 Lite WASM** (`vendor/stockfish/`) © para pengembang Stockfish, dilisensikan **GPL v3** — lihat `vendor/stockfish/COPYING.txt`. Paket diambil dari npm `stockfish@19.0.2` (`bin/stockfish-19-lite-single.js` + `.wasm`).
- **Ikon** berasal dari gambar yang disediakan pengguna (`assets/icon-source.jpg`).
- Karena membundel Stockfish (GPLv3), distribusi gabungan ekstensi ini mengikuti GPLv3.
