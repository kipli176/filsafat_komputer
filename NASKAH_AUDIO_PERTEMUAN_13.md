# Naskah Audio Pertemuan 13

## Evaluasi dan Pemilihan Alternatif Solusi Sistem Komputer

Naskah ini digunakan sebagai penjelasan mandiri untuk setiap slide. Audio tidak perlu diputar otomatis saat halaman pertama kali dibuka. Setelah mahasiswa menekan **Putar audio**, perpindahan slide dapat melanjutkan audio secara otomatis.

Gaya suara: dosen yang ramah, jelas, tenang, dan mengajak berpikir. Gunakan tempo sedang serta jeda singkat setelah pertanyaan.

---

## Slide 1 — Orientasi: Dari Merancang ke Memilih

Selamat datang pada pertemuan ketiga belas. Pada pertemuan lalu kita sudah merancang lebih dari satu alternatif solusi. Kita tahu bahwa perangkat keras dan perangkat lunak dipilih berdasarkan fungsi yang diperlukan. Kita juga tahu bahwa tingkat otomatisasi dan peran manusia bisa berbeda pada setiap solusi. Hari ini kita melangkah ke tahap berikutnya. Kita tidak hanya merancang, tetapi belajar menilai, membandingkan, lalu memilih. Pilihan yang baik bukan yang terlihat paling canggih, melainkan yang dapat dipertanggungjawabkan dengan alasan yang jelas.

Perkiraan durasi: 45–55 detik.

---

## Slide 2 — Kasus: Dua Alternatif Penyiraman

Mari kita gunakan kasus yang sudah kita kenal, yaitu penyiraman tanaman. Ada dua alternatif yang bisa kita bandingkan. Alternatif A, sistem membaca kondisi tanah lalu memberi informasi kepada manusia untuk melakukan penyiraman. Alternatif B, sistem membaca kondisi tanah lalu mengaktifkan penyiraman secara otomatis. Keduanya mungkin bisa memenuhi kebutuhan dasar. Tetapi pertanyaannya, apakah keduanya sama baik untuk semua situasi? Belum tentu. Karena itu kita perlu cara yang teratur untuk menilai dan membandingkan keduanya.

Perkiraan durasi: 40–50 detik.

---

## Slide 3 — Kriteria Evaluasi

Alat utama kita hari ini adalah kriteria. Kriteria adalah dasar yang kita gunakan untuk menilai atau membandingkan solusi. Tanpa kriteria, pilihan mudah berubah menjadi sekadar saya suka yang ini. Ada beberapa kriteria yang bisa dipakai. Pertama, kesesuaian dengan kebutuhan: apakah solusi benar-benar menjawab masalah utama? Kedua, fungsi dan integrasi: apakah input, process, dan output bekerja sebagai satu alur? Ketiga, kompleksitas: berapa banyak bagian yang harus bekerja bersama? Keempat, keterbatasan: misalnya ketergantungan pada listrik, sensor, jaringan, manusia, atau kondisi lingkungan. Ingat, kriteria yang berbeda bisa menghasilkan pilihan yang berbeda.

Perkiraan durasi: 50–60 detik.

---

## Slide 4 — Trade-off: Diperoleh vs Dikorbankan

Dalam memilih solusi, ada konsep penting yang disebut trade-off. Alternatif yang otomatis bisa mengurangi pekerjaan manusia, tetapi membutuhkan lebih banyak komponen dan pengendalian. Alternatif yang sederhana lebih mudah dipahami dan dirawat, tetapi membutuhkan keterlibatan manusia yang lebih besar. Jadi, keuntungan pada satu sisi bisa disertai konsekuensi pada sisi lain. Tidak ada solusi yang sempurna untuk semua keadaan. Tugas kita adalah memahami apa yang diperoleh dan apa yang dikorbankan, lalu memutuskan mana yang paling sesuai dengan kebutuhan.

Perkiraan durasi: 45–55 detik.

---

## Slide 5 — Penerapan: Bandingkan A dan B

Sekarang kita bandingkan dua alternatif kita. Alternatif A, pemberitahuan kepada manusia. Kelebihannya, lebih sederhana dan manusia tetap mengendalikan tindakan. Keterbatasannya, masih membutuhkan orang untuk melakukan penyiraman. Alternatif B, penyiraman otomatis. Kelebihannya, pekerjaan rutin manusia berkurang. Keterbatasannya, integrasinya lebih kompleks dan lebih banyak bagian yang bisa gagal. Perhatikan, kita tidak langsung menyebut mana yang terbaik. Kita dulu memetakan kelebihan dan keterbatasan masing-masing secara jujur.

Perkiraan durasi: 45–55 detik.

---

## Slide 6 — Menyusun Argumentasi

Setelah membandingkan, kita harus mampu menjelaskan pilihan kita. Ada pola sederhana untuk menyusun argumentasi. Pertama, pilihan: solusi mana yang dipilih? Kedua, alasan: berdasarkan kriteria apa? Ketiga, bukti: bagian mana dari solusi yang mendukung alasan itu? Keempat, keterbatasan: apa kelemahan pilihan tersebut? Dan kelima, kesimpulan: mengapa pilihan ini tetap paling sesuai untuk konteks kasus? Dengan pola ini, pilihan kita bukan sekadar selera, tetapi bisa dipertanggungjawabkan.

Perkiraan durasi: 45–55 detik.

---

## Slide 7 — Rangkuman, Exit Ticket, dan Jembatan

Mari kita simpulkan. Evaluasi solusi membutuhkan kriteria yang jelas. Kriteria utamanya adalah kebutuhan, fungsi, kompleksitas, keterbatasan, dan integrasi perangkat keras serta perangkat lunak. Setiap alternatif punya kelebihan, kekurangan, dan trade-off. Solusi terbaik bukan yang paling canggih, tetapi yang paling sesuai kebutuhan. Dan pemilihan harus disertai argumentasi yang logis. Sekarang, buatlah satu exit ticket: tuliskan satu kriteria yang menurutmu paling penting beserta alasannya. Pada pertemuan berikutnya, kita akan menyatukan seluruh proses menjadi analisis dan rancangan solusi yang utuh. Sampai jumpa.

Perkiraan durasi: 50–60 detik.

---

## Pemetaan ke slide aplikasi

Pertemuan 13 di aplikasi memakai 7 slide, sehingga narasi di atas bersifat satu-ke-satu dengan slide.

## Rancangan perilaku pemutar audio

1. Saat halaman dibuka, audio tidak langsung berbunyi.
2. Tombol **Putar audio** mengaktifkan mode audio pada slide aktif.
3. **Berikutnya** / **Sebelumnya** / pilih slide langsung menghentikan audio lama dan memutar audio slide tujuan.
4. **Jeda** mempertahankan posisi waktu; menekan putar melanjutkan dari posisi itu.
5. Saat mode audio aktif dan satu file selesai, slide maju satu langkah dan memutar file berikutnya.
6. Pada slide terakhir, audio berhenti dan mode audio nonaktif.
7. Keluar dari modul menghentikan dan melepaskan audio.
8. Audio yang hilang atau tertahan menampilkan pesan yang terlihat tetapi tidak fatal.
