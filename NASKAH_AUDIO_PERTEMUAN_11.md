# Naskah Audio Pertemuan 11

## Abstraksi, Representasi, dan Model Sistem Komputer

Naskah ini digunakan sebagai penjelasan mandiri untuk setiap slide. Audio tidak perlu diputar otomatis saat halaman pertama kali dibuka. Setelah mahasiswa menekan **Putar audio**, perpindahan slide dapat melanjutkan audio secara otomatis.

Gaya suara: dosen yang ramah, jelas, tenang, dan mengajak berpikir. Gunakan tempo sedang serta jeda singkat setelah pertanyaan.

---

## Slide 1 — Orientasi: Dari Kebutuhan ke Model

Selamat datang pada pertemuan kesebelas. Pada pertemuan lalu kita sudah memisahkan tiga hal yang berbeda: masalah, kebutuhan, dan solusi. Kebutuhan fungsional menjelaskan apa yang harus bisa dilakukan sistem, sedangkan kebutuhan nonfungsional menjelaskan seperti apa sistem yang baik itu. Hari ini kita melangkah lebih jauh. Kita akan belajar menyederhanakan kebutuhan menjadi sebuah gambaran atau model sistem. Tiga kata kunci yang akan kita pelajari adalah abstraksi, representasi, dan model. Kita juga akan belajar menggambarkan hubungan input, process, dan output. Semua ini adalah jembatan dari kebutuhan menuju rancangan.

Perkiraan durasi: 45–55 detik.

---

## Slide 2 — Kasus Utama: Penyiraman Tanaman

Mari kita mulai dari kasus yang sudah kita kenal, yaitu penyiraman tanaman. Tanaman perlu disiram ketika kondisi tanah mulai kering. Namun saat ini penyiraman masih dilakukan berdasarkan perkiraan waktu saja. Padahal tanah belum tentu kering setiap kali jadwal tiba. Tujuan kita sederhana: membantu menentukan kapan penyiraman benar-benar perlu dilakukan. Penting untuk diingat, pada tahap ini kita belum memilih merek sensor, belum menentukan mikrokontroler, dan belum menulis program. Kita juga belum membuat rangkaian. Kita hanya fokus memahami masalah dan kebutuhan terlebih dahulu.

Perkiraan durasi: 45–55 detik.

---

## Slide 3 — Abstraksi: Memilih yang Penting

Sekarang kita masuk ke konsep pertama, yaitu abstraksi. Abstraksi adalah cara menyederhanakan persoalan dengan memusatkan perhatian pada informasi yang penting untuk tujuan tertentu. Pertanyaannya selalu: detail mana yang benar-benar memengaruhi kebutuhan dan keputusan sistem? Pada kasus penyiraman, informasi yang relevan misalnya kondisi kelembapan tanah, kebutuhan tanaman, dan aturan kapan menyiram. Informasi yang tidak relevan untuk model sederhana misalnya warna pot, nama pemilik, atau merek sepatu orang yang menyiram. Perhatikan bahwa relevansi selalu bergantung pada tujuan model. Informasi yang tidak relevan justru membuat model menjadi lebih rumit tanpa membantu penyelesaian.

Perkiraan durasi: 50–60 detik.

---

## Slide 4 — Representasi dan Model

Selanjutnya ada dua istilah yang saling berkaitan: representasi dan model. Representasi adalah cara menggambarkan sesuatu agar dapat dipahami, dianalisis, atau diproses oleh sistem. Kondisi nyata perlu diubah menjadi bentuk yang berguna. Contohnya, kondisi tanah yang kering dapat direpresentasikan dengan sebuah nilai pembacaan tertentu. Sementara itu, model adalah gambaran sederhana mengenai bagian-bagian penting dan hubungan di dalam sebuah sistem. Model membantu kita berpikir sebelum membangun sistem yang sebenarnya. Model konseptual tidak harus memuat merek komponen atau kode program. Yang penting, model itu sesuai dengan kebutuhan yang sedang dianalisis.

Perkiraan durasi: 45–55 detik.

---

## Slide 5 — Model Input → Process → Output

Sekarang kita kenali kerangka dasar yang sangat berguna, yaitu model input, process, dan output. Input adalah informasi atau data yang diterima sistem. Process adalah aturan atau pengolahan yang dilakukan. Output adalah informasi atau tindakan yang dihasilkan. Mari kita terapkan pada kasus penyiraman. Masalahnya, penyiraman masih berdasarkan perkiraan waktu. Kebutuhannya, mengetahui kapan tanah memerlukan penyiraman. Input-nya adalah representasi kelembapan tanah. Process-nya adalah menentukan apakah kondisi memenuhi kriteria penyiraman. Dan output-nya adalah status perlu menyiram atau tidak. Dengan urutan ini, kebutuhan menjadi terstruktur.

Perkiraan durasi: 50–60 detik.

---

## Slide 6 — Penerapan: Susun Model dan Bandingkan

Satu hal yang perlu disadari: satu masalah bisa memiliki lebih dari satu model. Misalnya, model A menghasilkan informasi berupa perlu menyiram atau tidak. Model B menghasilkan tindakan berupa mulai atau hentikan penyiraman. Keduanya sama-sama benar, tetapi berbeda tujuan dan tingkat detail. Yang dinilai bukan kesamaan gambar, melainkan kesesuaian model dengan masalah dan kebutuhan. Sekarang, coba lakukan sendiri. Susun urutan masalah, kebutuhan, input, process, dan output untuk kasus penyiraman. Lalu gambarkan dalam diagram blok sederhana. Ingat, jangan dulu memilih merek sensor atau bahasa pemrograman.

Perkiraan durasi: 50–60 detik.

---

## Slide 7 — Rangkuman, Exit Ticket, dan Jembatan

Mari kita simpulkan pertemuan ini. Abstraksi adalah memilih informasi penting dan menyederhanakan persoalan. Representasi adalah menggambarkan kondisi agar dapat dianalisis atau diproses. Model adalah gambaran sederhana tentang bagian penting dan hubungan sistem. Model input, process, dan output membantu menerjemahkan kebutuhan menjadi struktur sistem yang jelas. Sekarang, buatlah satu exit ticket: pilih satu masalah sederhana, lalu tuliskan input, process, dan output-nya. Pada pertemuan berikutnya, kita akan menerjemahkan model itu menjadi fungsi perangkat keras dan perangkat lunak yang diperlukan. Sampai jumpa.

Perkiraan durasi: 50–60 detik.

---

## Pemetaan ke slide aplikasi

Pertemuan 11 di aplikasi memakai 7 slide, sehingga narasi di atas bersifat satu-ke-satu dengan slide.

## Rancangan perilaku pemutar audio

1. Saat halaman dibuka, audio tidak langsung berbunyi.
2. Tombol **Putar audio** mengaktifkan mode audio pada slide aktif.
3. **Berikutnya** / **Sebelumnya** / pilih slide langsung menghentikan audio lama dan memutar audio slide tujuan.
4. **Jeda** mempertahankan posisi waktu; menekan putar melanjutkan dari posisi itu.
5. Saat mode audio aktif dan satu file selesai, slide maju satu langkah dan memutar file berikutnya.
6. Pada slide terakhir, audio berhenti dan mode audio nonaktif.
7. Keluar dari modul menghentikan dan melepaskan audio.
8. Audio yang hilang atau tertahan menampilkan pesan yang terlihat tetapi tidak fatal.
