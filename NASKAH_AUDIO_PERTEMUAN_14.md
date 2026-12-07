# Naskah Audio Pertemuan 14

## Analisis dan Rancangan Solusi Sistem Komputer Terintegrasi

Naskah ini digunakan sebagai penjelasan mandiri untuk setiap slide. Audio tidak perlu diputar otomatis saat halaman pertama kali dibuka. Setelah mahasiswa menekan **Putar audio**, perpindahan slide dapat melanjutkan audio secara otomatis.

Gaya suara: dosen yang ramah, jelas, tenang, dan mengajak berpikir. Gunakan tempo sedang serta jeda singkat setelah pertanyaan.

---

## Slide 1 — Orientasi: Menyatukan P9–P13

Selamat datang pada pertemuan keempat belas. Hari ini kita menyatukan semua yang sudah dipelajari dari pertemuan sembilan sampai tiga belas. Pertemuan sembilan, kita melihat perangkat keras dan perangkat lunak sebagai satu sistem. Pertemuan sepuluh, masalah dan kebutuhan. Pertemuan sebelas, abstraksi dan model. Pertemuan dua belas, alternatif solusi yang terintegrasi. Pertemuan tiga belas, evaluasi dan pemilihan. Sekarang, kita rangkai semuanya menjadi satu analisis kasus yang utuh, dari masalah sampai solusi yang dipilih.

Perkiraan durasi: 45–55 detik.

---

## Slide 2 — Kasus: Kebun Pintar

Mari kita gunakan kasus kebun pintar. Petugas membutuhkan penyiraman yang tepat waktu, tetapi kondisi tanah tidak selalu diketahui. Kita akan merancang sistem dari kebutuhan sampai pengujian. Kasus ini menghubungkan semua langkah yang sudah kita pelajari sebelumnya. Ingat, kita belum memilih merek sensor atau bahasa pemrograman. Kita fokus pada alur berpikir yang utuh dan teratur.

Perkiraan durasi: 40–50 detik.

---

## Slide 3 — Analisis: Masalah ke Model

Kita mulai dari langkah-langkah analisis. Pertama, identifikasi masalah: tanaman terlambat disiram karena kondisi tanah tidak selalu diketahui. Kedua, analisis kebutuhan: petugas perlu mengetahui kondisi tanah, sistem harus mudah dirawat dan sesuai anggaran. Ketiga, abstraksi dan model: input berupa kelembapan, proses berupa perbandingan terhadap ambang, dan output berupa indikator atau pompa. Keempat, integrasi: sensor mengirim data ke pengendali, program memutuskan, lalu indikator atau pompa menjalankan keluaran. Setiap langkah mengalir ke langkah berikutnya.

Perkiraan durasi: 50–60 detik.

---

## Slide 4 — Dua Alternatif dan Evaluasi

Dari model itu, kita bisa menyusun lebih dari satu alternatif. Alternatif A, pemberitahuan kepada petugas. Alternatif B, penyiraman otomatis. Keduanya kemudian kita evaluasi. Bandingkan berdasarkan kebutuhan, fungsi, kompleksitas, biaya, dan keterbatasan. Setelah itu, pilih satu alternatif dengan alasan yang jelas. Yang penting, pilihan itu bisa ditelusuri kembali sampai ke kebutuhan dan masalah awal.

Perkiraan durasi: 40–50 detik.

---

## Slide 5 — Perspektif Filsafat

Agar analisis kita lebih utuh, kita juga melihat dari tiga perspektif filsafat. Ontologi, yaitu unsur-unsur apa saja yang ada di dalam sistem. Epistemologi, yaitu bukti pengujian apa yang menunjukkan sistem bekerja benar. Aksiologi, yaitu manfaat, penggunaan air, dan risiko yang muncul. Dengan tiga perspektif ini, kita tidak hanya bertanya apakah sistem bekerja, tetapi juga apa dasarnya, bagaimana kita tahu, dan untuk apa sistem itu dibuat.

Perkiraan durasi: 40–50 detik.

---

## Slide 6 — Penerapan: Checklist Rancangan Utuh

Sebelum rancangan dianggap utuh, ada beberapa hal yang perlu kita periksa. Masalah tidak boleh tercampur dengan solusi. Kebutuhan pengguna dan sistem harus jelas. Model harus sesuai kebutuhan, dan alur input, process, output harus bisa dijelaskan. Fungsi perangkat keras dan perangkat lunak harus punya alasan. Harus ada minimal dua alternatif yang dibandingkan kelebihan dan keterbatasannya. Solusi pilihan harus punya argumentasi. Dan manfaat serta konsekuensi penggunaan ikut dipertimbangkan. Kalau semua terpenuhi, rancangan kita sudah cukup utuh.

Perkiraan durasi: 50–60 detik.

---

## Slide 7 — Rangkuman, Exit Ticket, dan Jembatan

Mari kita simpulkan. Pertemuan ini menyatukan proses dari masalah sampai pemilihan solusi. Rancangan yang baik harus sesuai kebutuhan dan menunjukkan integrasi perangkat keras serta perangkat lunak. Alternatif perlu dibandingkan, bukan sekadar disebutkan. Dan pilihan solusi harus bisa dipertanggungjawabkan dengan argumentasi. Konsep Filsafat Ilmu Komputer membantu kita melihat objek, pengetahuan, tujuan, manfaat, dan konsekuensi sistem. Sekarang, buatlah satu exit ticket: tuliskan satu bagian dari rancangan yang menurutmu paling penting beserta alasannya. Pada pertemuan berikutnya, kita akan presentasi, evaluasi, dan peer review. Sampai jumpa.

Perkiraan durasi: 50–60 detik.

---

## Pemetaan ke slide aplikasi

Pertemuan 14 di aplikasi memakai 7 slide, sehingga narasi di atas bersifat satu-ke-satu dengan slide.

## Rancangan perilaku pemutar audio

1. Saat halaman dibuka, audio tidak langsung berbunyi.
2. Tombol **Putar audio** mengaktifkan mode audio pada slide aktif.
3. **Berikutnya** / **Sebelumnya** / pilih slide langsung menghentikan audio lama dan memutar audio slide tujuan.
4. **Jeda** mempertahankan posisi waktu; menekan putar melanjutkan dari posisi itu.
5. Saat mode audio aktif dan satu file selesai, slide maju satu langkah dan memutar file berikutnya.
6. Pada slide terakhir, audio berhenti dan mode audio nonaktif.
7. Keluar dari modul menghentikan dan melepaskan audio.
8. Audio yang hilang atau tertahan menampilkan pesan yang terlihat tetapi tidak fatal.
