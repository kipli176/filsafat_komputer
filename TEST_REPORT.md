# Test Report Philosophy Quest V4.0

Tanggal: 29 November 2026  
Pembaruan pengujian: 7 Desember 2026  
Lingkungan: Chrome aktual melalui DevTools, server lokal `127.0.0.1`, Node.js syntax checker.

## Ringkasan

| Area | Skenario | Hasil aktual | Status |
|---|---|---|---|
| Sintaks | Seluruh JavaScript inline diperiksa dengan `node --check` | Tidak ada syntax error | Lulus |
| Modul | Membuka seluruh 14 modul | Semua modul dirender | Lulus |
| Slide | Merender setiap slide pada setiap modul | 98 slide berhasil dirender (14 modul × 7 slide) | Lulus |
| Tahap | Memeriksa navigasi enam tahap per modul | Enam tombol tersedia pada semua modul | Lulus |
| Cek pemahaman | Membuka cek cepat seluruh 14 modul | Setiap modul menampilkan 3 pilihan dengan tepat 1 jawaban benar | Lulus |
| Pertemuan 3 | Memeriksa objek material/formal pada konsep, penerapan, rangkuman, cek cepat, dan audio | Istilah dijelaskan eksplisit; Slide 2, 6, dan 7 memakai audio revisi | Lulus |
| Pertemuan 15 | Memeriksa orientasi bahasa, tindakan mahasiswa, naskah, dan audio | Tujuh slide berorientasi mahasiswa; tujuh audio Natural TTS–Achernar valid | Lulus |
| Laboratorium | Merender dan memperbarui 14 laboratorium | Semua memiliki scene dan hasil dinamis | Lulus |
| Ponsel | Viewport 390×844, seluruh modul | Tidak ditemukan overflow horizontal | Lulus |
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

| Pertemuan | Slide | Laboratorium | Enam tahap | Overflow 390 px |
|---:|---:|---|---|---|
| 1 | 7 | Ada | Ada | Tidak |
| 2 | 7 | Ada | Ada | Tidak |
| 3 | 7 | Ada | Ada | Tidak |
| 4 | 7 | Ada | Ada | Tidak |
| 5 | 7 | Ada | Ada | Tidak |
| 6 | 7 | Ada | Ada | Tidak |
| 7 | 7 | Ada | Ada | Tidak |
| 9 | 7 | Ada | Ada | Tidak |
| 10 | 7 | Ada | Ada | Tidak |
| 11 | 7 | Ada | Ada | Tidak |
| 12 | 7 | Ada | Ada | Tidak |
| 13 | 7 | Ada | Ada | Tidak |
| 14 | 7 | Ada | Ada | Tidak |
| 15 | 7 | Ada | Ada | Tidak |

## Temuan browser

- Tidak ditemukan error JavaScript aplikasi.
- Browser memberi peringatan pencegahan pelacakan untuk CDN GSAP dan canvas-confetti. Keduanya peningkatan opsional; fungsi inti tidak bergantung padanya.
- Peringatan identitas field pada Studio CBL diperbaiki dengan `id` dan `name` unik.

## Screenshot

Screenshot laboratorium (14 file `lab-01.png` sampai `lab-14.png`) tidak lagi disertakan dalam repositori. Hasil visual laboratorium dapat diperiksa langsung pada tiap modul di aplikasi.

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

## Regression finalisasi akademik 4.0.2

| Area | Expected | Actual | Status |
|---|---|---|---|
| P6 normal/batas | Nilai 39 menyalakan lampu; batas 40 mematikannya | ON pada 39, OFF pada 40; mode science memberi alur hipotesis-bukti | Lulus |
| P7 normal/gagal/reset | Hanya urutan baca–bandingkan–putuskan–keluaran yang valid | Urutan benar diterima; duplikat dan nilai reset ditolak | Lulus |
| P10 normal/gagal | Jawaban wawancara diklasifikasikan sesuai jenisnya | Masalah, kebutuhan, solusi diterima pada kelas tepat; salah kelas ditolak | Lulus |
| P13 normal/batas | Rekomendasi berubah mengikuti empat kriteria | A=92/B=41 pada skenario A; A=59/B=100 pada skenario B dan batas anggaran 750 | Lulus |
| P15 normal/gagal/reset | Status siap memerlukan bukti, keterlacakan, revisi, dan uji ulang | Lengkap menghasilkan siap; satu syarat dilepas dan reset menghasilkan belum lengkap | Lulus |
| 14 laboratorium | Semua scene, hasil, dan reset tetap tersedia | 14/14 dirender, memberi hasil, dan memiliki reset | Lulus |
| Responsif terdampak | Tidak ada overflow horizontal | Lulus pada 1280, 768, dan 375 px | Lulus |
| Console | Tidak ada error aplikasi | 0 error; 2 peringatan tracking-prevention CDN opsional | Lulus |

Pengujian Google Apps Script tidak diulang karena perubahan hanya menyentuh renderer laboratorium dan tidak mengubah endpoint, payload, penyimpanan, atau fungsi sinkronisasi.

### Regression tampilan reset 4.0.3

Kartu laboratorium dan bar reset kini memiliki sambungan sudut konsisten. Tombol tetap terbaca, dapat diklik, dan tidak menimbulkan overflow pada viewport 1280 px maupun 375 px.
