# Audit Temuan dan Perbaikan Philosophy Quest V4.0

Tanggal audit: 29 November 2026  
Pembaruan verifikasi: 7 Desember 2026

## Ruang lingkup

Audit mencakup 14 modul yang tersedia (pertemuan 1–7 dan 9–15), 98 slide pembelajaran (masing-masing 7 slide), peta, materi, laboratorium, misi, cek pemahaman, latihan UTS/UAS, Studio CBL, penyimpanan lokal, ekspor/impor, audio penjelasan, serta tampilan responsif.

RPS resmi tersedia sebagai `REVISI RPS GASAL 2026-2027 TEKNIK KOMPUTER (1).docx`. Tidak ada berkas PPT mandiri di workspace; sesuai konfirmasi pengguna, materi slide yang tertanam pada aplikasi dipakai sebagai baseline PPT. Tidak ada materi yang dikarang di luar kedua sumber tersebut. Kasus utama diverifikasi mengikuti pemetaan ATM, Wi-Fi, absensi, lampu otomatis, Kebun Pintar, dan proyek CBL.

## Finalisasi akademik 14 modul

| ID | Pertemuan | Temuan | Dampak | Perbaikan | Hasil uji |
|---|---:|---|---|---|---|
| AKD-01 | 6 | Laboratorium ambang lampu mengulang mekanisme pertemuan 7 dan belum membedakan ilmu sebagai science dan engineering | Kompetensi pertemuan 6 tidak terukur secara khas | Mengganti simulasi dengan perbandingan tujuan, proses, bukti, dan keluaran science/engineering | Mode science menampilkan siklus hipotesis-bukti; mode engineering menghasilkan ON pada 39 dan OFF pada batas 40 — lulus |
| AKD-02 | 7 | Laboratorium ambang belum melatih relasi algoritma, program, software, dan hardware | Mahasiswa tidak menguji ketergantungan urutan komputasi | Mengganti kontrol dengan empat blok algoritma yang harus disusun sekali dan berurutan | Urutan benar diterima; urutan awal, duplikat, dan hasil reset ditolak — lulus |
| AKD-03 | 10 | Dua checkbox belum merepresentasikan penggalian masalah dan kebutuhan pengguna | Solusi teknologi dapat dipilih sebelum kebutuhan dipahami | Menambahkan wawancara virtual serta klasifikasi masalah, kebutuhan fungsional, dan pilihan solusi | Klasifikasi tepat diterima; klasifikasi kebutuhan sebagai solusi ditolak — lulus |
| AKD-04 | 13 | Hasil berbasis anggaran saja belum menjadi matriks keputusan multikriteria | Trade-off alternatif tidak transparan | Menambahkan matriks biaya, keandalan, ketersediaan petugas, dan kemampuan perawatan | Parameter rendah mendukung A (92:41); kondisi kompleks mendukung B (59:100); rekomendasi dinyatakan tidak mutlak — lulus |
| AKD-05 | 15 | Dua checkbox belum menguji evaluasi bukti dan tindak lanjut presentasi | Masukan dapat dianggap selesai tanpa revisi dan pengujian ulang | Menambahkan siklus pertanyaan, bukti, keterlacakan, revisi, dan uji ulang | Status siap hanya muncul saat bukti, keterlacakan, revisi, dan uji ulang lengkap; gagal/reset kembali belum lengkap — lulus |
| UI-01 | Semua | Sudut bawah kiri kartu laboratorium masih membulat saat bar reset ditempelkan | Garis batas tampak terputus dan tombol reset terlihat tidak menyatu | Mengubah kedua sudut bawah kartu laboratorium menjadi siku agar tersambung dengan bar reset | Radius kartu `18px 18px 0 0` dan bar `0 0 14px 14px`; desktop serta 375 px tanpa overflow — lulus |
| AKD-06 | 2–15 | Cek cepat hanya memiliki dua pilihan sehingga peluang menebak terlalu besar | Pemeriksaan pemahaman kurang mampu membedakan pemahaman dari tebakan | Menambahkan satu pengecoh konseptual yang relevan pada setiap pertemuan tanpa mengubah jawaban benar | Seluruh 14 modul menampilkan 3 pilihan, tepat 1 jawaban benar, dan tidak menimbulkan overflow pada 390 px — lulus |
| AKD-07 | 3 | Materi ontologi belum menyebut dan membedakan objek material serta objek formal secara eksplisit | Salah satu pokok RPS Pertemuan 3 belum terlihat dan belum diperiksa langsung | Menambahkan definisi, penerapan pada sistem absensi, exit ticket, cek cepat, naskah audio, serta audio baru untuk Slide 2, 6, dan 7 | Tujuh slide dan tujuh WAV tetap lengkap; cek cepat memiliki 3 pilihan dengan tepat 1 jawaban benar — lulus |
| AKD-08 | 15 | Beberapa slide masih berupa agenda, pengaturan kelas, dan rubrik dari sudut pandang dosen | Halaman kurang cocok untuk dipelajari kembali secara mandiri oleh mahasiswa | Mengubah tujuh slide menjadi target mahasiswa, alur presentasi, pengelolaan peran, cek mandiri, peer review, keputusan revisi, dan produk akhir; seluruh narasi serta audio diperbarui | Tidak ada lagi instruksi operasional khusus dosen; tujuh slide dan tujuh WAV valid serta tetap sesuai capaian RPS — lulus |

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
| Tombol fullscreen menunjuk ID lama setelah refactor tahap | Fullscreen Pemahaman Konsep tidak bekerja | `vMod`, aksi `fs`, CSS fullscreen | Memulihkan container `#sp`, menambahkan layout fullscreen stabil, label keluar, dan penanganan error |
| Header membungkus pada 1024–1280 px dan menutupi judul ketika menuju tahap | Konten terpotong dan jarak visual tidak konsisten | `.top`, breakpoint responsif | Menata ulang breakpoint 1180 px dan menjaga header satu baris hanya saat ruang cukup |
| Reset laboratorium terpisah tanpa hierarki visual | Tombol tampak mengambang dan jaraknya tidak proporsional | `.lab-actions` | Membuat bar aksi yang menyatu dengan kartu laboratorium |
| Navigasi tahap memperlebar dokumen pada tablet | Terjadi overflow horizontal kecil | `.stage-nav`, root layout | Membatasi container, mempertahankan scroll internal, dan mencegah overflow halaman |
| Penyimpanan lokal memicu sinkronisasi anonim | Sheet berpotensi dipenuhi identitas acak | `save()` | Sinkronisasi otomatis hanya dijadwalkan setelah NIM tersedia; penyimpanan lokal tetap aktif |

## Konsistensi akademik yang diperiksa

- PIN diperlakukan sebagai bukti autentikasi, bukan kepastian identitas.
- Bukti pengujian memperkuat atau melemahkan klaim, bukan menghasilkan kepastian mutlak.
- Data sensor dibedakan dari kondisi dunia nyata dan dari tindakan fisik.
- Algoritma dibedakan dari program dan implementasi perangkat.
- Perilaku kegagalan dijelaskan sebagai asumsi desain simulasi.
- Alternatif Kebun Pintar dibandingkan berdasarkan kebutuhan, biaya, kompleksitas, perawatan, dan risiko.
- Esai serta proyek CBL tetap memerlukan penilaian dosen.

## Keterbatasan

- Kesesuaian dengan RPS telah diverifikasi dari DOCX resmi. Verifikasi terhadap PPT eksternal terpisah tidak dapat dilakukan karena berkas tersebut tidak ada; baseline PPT terbatas pada slide yang tertanam di HTML sebagaimana dikonfirmasi pengguna.
- Integrasi produksi Google Apps Script diuji dengan identitas sintetis `TEST-PQ-V4-20261129-1245`. Baris uji sengaja diberi nama `AUTOMATED TEST - HAPUS JIKA PERLU` agar mudah dikenali.
- Pengujian visual dilakukan pada screenshot hasil render, bukan pada perangkat fisik mahasiswa.
