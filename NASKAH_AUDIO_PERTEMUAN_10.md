# Naskah Audio Pertemuan 10

## Analisis Masalah dan Kebutuhan Sistem Komputer

Naskah ini digunakan sebagai penjelasan mandiri untuk setiap slide. Audio tidak perlu diputar otomatis saat halaman pertama kali dibuka. Setelah mahasiswa menekan **Putar audio**, perpindahan slide dapat melanjutkan audio secara otomatis.

Gaya suara: dosen yang ramah, jelas, tenang, dan mengajak berpikir. Gunakan tempo sedang serta jeda singkat setelah pertanyaan.

---

## Slide 1 — Orientasi: Sebelum Memilih Teknologi

Selamat datang pada pertemuan kesepuluh. Pada pertemuan lalu kita sudah melihat sistem komputer sebagai satu kesatuan yang terdiri dari perangkat keras, perangkat lunak, data, proses, input, dan output. Semua komponen itu bekerja untuk memenuhi suatu kebutuhan. Sekarang muncul pertanyaan penting: sebelum kita menentukan perangkat keras dan perangkat lunak, bagaimana kita tahu apa yang sebenarnya dibutuhkan? Hari ini kita akan belajar membedakan masalah, kebutuhan, dan solusi. Kita juga akan belajar mengenali kebutuhan pengguna, serta membedakan kebutuhan fungsional dan kebutuhan nonfungsional.

Perkiraan durasi: 45–55 detik.

---

## Slide 2 — Kasus Utama: Kebun Terlambat Disiram

Mari kita mulai dari sebuah kasus yang dekat dengan kehidupan sehari-hari. Ada seorang petugas kebun yang tidak selalu mengetahui kondisi tanah. Akibatnya, tanaman sering terlambat disiram, atau justru disiram secara berlebihan. Tujuan kita sederhana: tanaman harus mendapat air tepat waktu. Penting untuk diingat, pada tahap ini kita belum memilih sensor, belum menentukan mikrokontroler, dan belum memilih bahasa pemrograman. Kita baru mulai memahami masalah dan kebutuhannya. Jangan terburu-buru melompat ke solusi.

Perkiraan durasi: 40–50 detik.

---

## Slide 3 — Masalah, Kebutuhan, dan Solusi

Sekarang kita bedakan tiga istilah yang sering tertukar. Masalah adalah keadaan yang tidak sesuai atau hambatan yang dialami. Kebutuhan adalah kondisi atau fungsi yang harus dipenuhi agar masalah dapat ditangani. Solusi adalah cara atau rancangan untuk memenuhi kebutuhan tersebut. Kesalahan yang paling umum adalah melihat masalah lalu langsung memilih perangkat. Mari kita terapkan pada kasus kebun. Masalahnya, tanaman terlambat disiram. Kebutuhannya, petugas mengetahui kapan tanah kering. Solusinya bisa berupa indikator atau pompa otomatis, dan itu baru kita pikirkan belakangan.

Perkiraan durasi: 50–60 detik.

---

## Slide 4 — Siapa Penggunanya?

Kebutuhan sistem tidak muncul begitu saja. Kebutuhan berasal dari orang atau lingkungan yang menggunakan atau terdampak oleh sistem. Pengguna dapat memiliki kemampuan, kebiasaan, dan keterbatasan yang berbeda-beda. Karena itu, kita perlu bertanya beberapa hal sederhana. Siapa yang menggunakan sistem? Kapan sistem digunakan? Dalam kondisi seperti apa? Dan apa yang dianggap berhasil oleh pengguna? Solusi yang baik harus sesuai dengan konteks penggunanya. Sistem yang sama bisa saja terasa tepat bagi satu pengguna, tetapi tidak tepat bagi pengguna lain.

Perkiraan durasi: 45–55 detik.

---

## Slide 5 — Kebutuhan Fungsional dan Nonfungsional

Selanjutnya kita kenali dua jenis kebutuhan. Kebutuhan fungsional menjelaskan apa yang harus bisa dilakukan sistem. Pada kasus kebun, misalnya membaca kelembapan tanah, menentukan kondisi kering, dan memberi pemberitahuan atau mengendalikan pompa sesuai rancangan. Kebutuhan nonfungsional menjelaskan seperti apa sistem yang baik itu. Contohnya, respons tidak terlalu lambat, aman digunakan, mudah dirawat, biaya sesuai kemampuan, dan tetap bekerja pada kondisi lingkungan yang ditentukan. Singkatnya, fungsional menjawab sistem harus bisa apa, nonfungsional menjawab sistem yang baik itu seperti apa.

Perkiraan durasi: 50–60 detik.

---

## Slide 6 — Penerapan: Analisis Sebelum Solusi

Sekarang kita latih urutan berpikir yang benar. Jangan langsung berkata pakai sensor ini atau pakai aplikasi itu, karena itu berarti sudah melompat ke solusi. Mulailah dari urutan berikut. Pertama, identifikasi keadaan atau keluhan yang menjadi masalah. Kedua, tentukan siapa pengguna atau pihak yang terdampak. Ketiga, tentukan tujuan yang ingin dicapai. Keempat, rumuskan kebutuhan fungsional. Kelima, rumuskan kebutuhan nonfungsional. Baru setelah itu, pikirkan beberapa kemungkinan solusi. Ingat, teknologi dipilih karena sesuai kebutuhan, bukan karena terlihat paling canggih.

Perkiraan durasi: 50–60 detik.

---

## Slide 7 — Rangkuman, Exit Ticket, dan Jembatan

Mari kita simpulkan. Masalah adalah keadaan yang perlu ditangani. Kebutuhan adalah kondisi atau fungsi yang harus dipenuhi. Solusi adalah cara untuk memenuhi kebutuhan itu. Kebutuhan fungsional menjawab sistem harus bisa apa, sedangkan kebutuhan nonfungsional menjawab sistem yang baik harus seperti apa. Perangkat keras dan perangkat lunak baru dipilih setelah masalah dan kebutuhan dipahami. Sekarang, buatlah satu exit ticket: tuliskan satu masalah sehari-hari, satu kebutuhan fungsional, dan satu kebutuhan nonfungsional. Pada pertemuan berikutnya, kita akan belajar abstraksi, representasi, dan model sederhana untuk menggambarkan masalah sistem. Sampai jumpa.

Perkiraan durasi: 55–65 detik.

---

## Pemetaan ke slide aplikasi

Pertemuan 10 di aplikasi memakai 7 slide, sehingga narasi di atas bersifat satu-ke-satu dengan slide.

## Rancangan perilaku pemutar audio

1. Saat halaman dibuka, audio tidak langsung berbunyi.
2. Tombol **Putar audio** mengaktifkan mode audio pada slide aktif.
3. **Berikutnya** / **Sebelumnya** / pilih slide langsung menghentikan audio lama dan memutar audio slide tujuan.
4. **Jeda** mempertahankan posisi waktu; menekan putar melanjutkan dari posisi itu.
5. Saat mode audio aktif dan satu file selesai, slide maju satu langkah dan memutar file berikutnya.
6. Pada slide terakhir, audio berhenti dan mode audio nonaktif.
7. Keluar dari modul menghentikan dan melepaskan audio.
8. Audio yang hilang atau tertahan menampilkan pesan yang terlihat tetapi tidak fatal.
