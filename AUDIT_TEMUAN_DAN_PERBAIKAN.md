# Audit Temuan dan Perbaikan Philosophy Quest V4.0

Tanggal audit: 29 November 2026

## Ruang lingkup

Audit mencakup 14 modul yang tersedia (pertemuan 1–7 dan 9–15), 189 slide, peta, materi, laboratorium, misi, cek pemahaman, latihan UTS/UAS, Studio CBL, penyimpanan lokal, ekspor/impor, serta tampilan responsif.

RPS revisi dan berkas PPT asli tidak tersedia di workspace. Karena itu audit akademik dibatasi pada materi yang telah tertanam dalam V3.3; tidak ada klaim baru yang ditambahkan di luar sumber tersebut. Kasus utama diverifikasi mengikuti pemetaan ATM, Wi-Fi, absensi, lampu otomatis, Kebun Pintar, dan proyek CBL.

## Temuan dan tindakan

| Temuan | Dampak | Lokasi | Perbaikan |
|---|---|---|---|
| Struktur modul berupa halaman panjang tanpa navigasi tahap | Mahasiswa sulit mengetahui posisi belajar | Renderer `vMod` | Enam tahap bernomor ditambahkan dengan navigasi langsung dan posisi tersimpan |
| Posisi hanya tersimpan sampai modul/slide | Pengguna kehilangan tahap terakhir | State `S` | Menambahkan state tahap per modul; state lama tetap dapat dimuat |
| XP mudah disalahartikan sebagai nilai | Evaluasi akademik menjadi ambigu | Header dan peta | XP diberi label partisipasi; progres materi dan hasil latihan dipisahkan |
| Hasil latihan hanya menyimpan status terbaik | Proses belajar tidak terlihat | `opt` dan `quiz` | Mencatat percobaan pertama, terakhir, terbaik, dan jumlah percobaan |
| Umpan balik salah terlalu umum | Sulit memahami alasan jawaban | `opt` dan `quiz` | Menyebut pilihan dan menghubungkannya dengan konsep modul |
| Istilah akademik tersebar tanpa rujukan cepat | Hambatan bagi pemula | Halaman Panduan | Menambahkan glosarium ringkas |
| Form CBL tidak memiliki identitas field | Audit browser memberi peringatan | `vProject` | Menambahkan `id` dan `name` unik |
| Validasi impor hanya memeriksa sebagian struktur | Data rusak dapat masuk ke state | Handler impor | Memvalidasi nomor modul, objek state, tahap, dan riwayat percobaan |
| Laboratorium memakai parameter fiktif tanpa penanda konsisten | Hasil dapat disalahartikan sebagai pengukuran | Laboratorium | Penanda “simulasi pendidikan” dipertahankan pada setiap laboratorium dan Panduan |
| Ketergantungan animasi/font dari CDN | Estetika/animasi berkurang saat offline | `<head>` | Pembelajaran inti tetap berjalan tanpa GSAP, confetti, dan webfont; reduced motion dihormati |

## Konsistensi akademik yang diperiksa

- PIN diperlakukan sebagai bukti autentikasi, bukan kepastian identitas.
- Bukti pengujian memperkuat atau melemahkan klaim, bukan menghasilkan kepastian mutlak.
- Data sensor dibedakan dari kondisi dunia nyata dan dari tindakan fisik.
- Algoritma dibedakan dari program dan implementasi perangkat.
- Perilaku kegagalan dijelaskan sebagai asumsi desain simulasi.
- Alternatif Kebun Pintar dibandingkan berdasarkan kebutuhan, biaya, kompleksitas, perawatan, dan risiko.
- Esai serta proyek CBL tetap memerlukan penilaian dosen.

## Keterbatasan

- Verifikasi kesesuaian kata demi kata terhadap RPS revisi dan seluruh PPT tidak dapat dilakukan karena berkas sumber tidak tersedia.
- Integrasi produksi Google Apps Script tidak diuji; endpoint diisolasi selama uji browser.
- Pengujian visual dilakukan pada screenshot hasil render, bukan pada perangkat fisik mahasiswa.
