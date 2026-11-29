# Test Report Philosophy Quest V4.0

Tanggal: 29 November 2026  
Lingkungan: Chrome aktual melalui DevTools, server lokal `127.0.0.1`, Node.js syntax checker.

## Ringkasan

| Area | Skenario | Hasil aktual | Status |
|---|---|---|---|
| Sintaks | Seluruh JavaScript inline diperiksa dengan `node --check` | Tidak ada syntax error | Lulus |
| Modul | Membuka seluruh 14 modul | Semua modul dirender | Lulus |
| Slide | Merender setiap slide pada setiap modul | 189 slide berhasil dirender | Lulus |
| Tahap | Memeriksa navigasi enam tahap per modul | Enam tombol tersedia pada semua modul | Lulus |
| Laboratorium | Merender dan memperbarui 14 laboratorium | Semua memiliki scene dan hasil dinamis | Lulus |
| Ponsel | Viewport 375×812, seluruh modul | Tidak ditemukan overflow horizontal | Lulus |
| Reduced motion | Preferensi `reduce` | Animasi tambahan tidak dijalankan | Lulus |
| Offline | Jaringan dibuat offline setelah dokumen dimuat | Materi, modul, laboratorium, UTS/UAS, dan CBL tetap berfungsi; font/animasi CDN menjadi fallback | Lulus dengan batasan |
| Latihan | Membuka bank UTS dan UAS | Masing-masing 7 latihan esai tersedia | Lulus |
| CBL | Membuka Studio CBL | 11 kolom netral tersedia | Lulus |
| Tema dan teks | Mengaktifkan mode gelap dan huruf + | Tema aktif dan ukuran menjadi 20 px | Lulus |
| Penyimpanan | Mengubah progres lalu membaca localStorage | State tersimpan | Lulus |
| Endpoint | Mengisolasi endpoint saat uji UI umum, lalu menguji produksi secara terpisah | Data sintetis berhasil ditulis dan dibaca kembali | Lulus |
| Fullscreen slide | Masuk/keluar fullscreen pada Pemahaman Konsep | Container memenuhi 1280×900, navigasi tetap terlihat, label berubah sesuai status | Lulus |
| Input laboratorium | Mengubah kontrol pada semua 14 modul | Scene atau hasil berubah pada seluruh modul; reset tersedia | Lulus |
| Responsif tablet | Seluruh modul pada 1024×768 dan 768×1024 | Tidak ada overflow horizontal | Lulus |
| Impor | File valid dan file berstruktur salah | Data valid dipulihkan; data salah ditolak dengan pesan | Lulus |
| Ekspor | Membuat Blob progres | JSON `application/json`, nama `progres-philosophy-quest.json` | Lulus |
| Google Apps Script | POST, GET, push UI, dan pull UI dengan identitas sintetis | State `done`, `qdone`, `notes`, `scores`, dan `last` kembali sesuai input | Lulus |
| Lighthouse | Snapshot mobile | Accessibility 100, Best Practices 100, Agentic Browsing 100; meta description kemudian ditambahkan untuk temuan SEO | Lulus |

## Pemeriksaan per modul

| Pertemuan | Slide | Laboratorium | Enam tahap | Overflow 375 px |
|---:|---:|---|---|---|
| 1 | 14 | Ada | Ada | Tidak |
| 2 | 14 | Ada | Ada | Tidak |
| 3 | 14 | Ada | Ada | Tidak |
| 4 | 14 | Ada | Ada | Tidak |
| 5 | 14 | Ada | Ada | Tidak |
| 6 | 14 | Ada | Ada | Tidak |
| 7 | 14 | Ada | Ada | Tidak |
| 9 | 14 | Ada | Ada | Tidak |
| 10 | 14 | Ada | Ada | Tidak |
| 11 | 14 | Ada | Ada | Tidak |
| 12 | 14 | Ada | Ada | Tidak |
| 13 | 14 | Ada | Ada | Tidak |
| 14 | 14 | Ada | Ada | Tidak |
| 15 | 7 | Ada | Ada | Tidak |

## Temuan browser

- Tidak ditemukan error JavaScript aplikasi.
- Browser memberi peringatan pencegahan pelacakan untuk CDN GSAP dan canvas-confetti. Keduanya peningkatan opsional; fungsi inti tidak bergantung padanya.
- Peringatan identitas field pada Studio CBL diperbaiki dengan `id` dan `name` unik.

## Screenshot

Screenshot laboratorium tersimpan di `screenshots/lab-01.png` sampai `screenshots/lab-14.png`. Nomor file mengikuti urutan 14 modul, sehingga setelah pertemuan 7, `lab-08.png` mewakili pertemuan 9.

## Uji integrasi Google Apps Script

- ID uji: `TEST-PQ-V4-20261129-1245`
- Nama: `AUTOMATED TEST - HAPUS JIKA PERLU`
- POST langsung mengembalikan `ok: true`.
- GET langsung mengembalikan state yang sama.
- Fungsi aplikasi `push()` menulis progres dan `pull()` memulihkan `done: [1,2]`, `qdone: [1]`, catatan uji, skor, dan `last: 1`.
- Data mahasiswa tidak digunakan atau diubah.

## Keterbatasan pengujian

- Baris data sintetis tetap berada di Sheet karena endpoint tidak menyediakan operasi hapus.
- Dialog unduh native tidak diarahkan ke filesystem; Blob, MIME type, dan nama file diverifikasi di browser.
- Screenshot diperiksa pada hasil render browser; variasi perangkat fisik dan pembaca layar nyata belum diuji.
