# Naskah Audio Pertemuan 1

## Pengantar Filsafat Ilmu Komputer

Naskah ini digunakan sebagai penjelasan mandiri untuk setiap slide. Audio tidak perlu diputar otomatis saat halaman pertama kali dibuka. Setelah mahasiswa menekan **Dengarkan penjelasan**, perpindahan slide dapat melanjutkan audio secara otomatis.

Gaya suara: dosen yang ramah, jelas, tenang, dan mengajak berpikir. Gunakan tempo sedang serta jeda singkat setelah pertanyaan.

---

## Slide 1 — Orientasi: Belajar Bertanya Lebih Dalam

Selamat datang pada mata kuliah Filsafat Ilmu Komputer. Mata kuliah ini bukan tentang menghafal pendapat para filsuf. Kita akan belajar melihat teknologi komputer dengan pertanyaan yang lebih mendalam. Kita tidak hanya bertanya bagaimana suatu sistem bekerja, tetapi juga apa dasarnya, tujuan pembuatannya, batas kemampuannya, dan dampaknya bagi manusia. Pada pertemuan ini, kita akan belajar membedakan pertanyaan teknis dan pertanyaan filosofis. Keduanya penting bagi mahasiswa Teknik Komputer agar mampu membuat sistem yang bekerja sekaligus memahami masalah yang sebenarnya perlu diselesaikan.

Perkiraan durasi: 45–55 detik.

---

## Slide 2 — Kasus Utama: ATM dan PIN

Mari mulai dengan situasi yang dekat dengan kehidupan sehari-hari. Seseorang memasukkan kartu ke mesin ATM, mengetik PIN yang benar, memilih jumlah uang, lalu transaksi berhasil. Dari sisi teknis, ATM telah mencocokkan kartu dan PIN serta menjalankan perintah sesuai aturan. Namun, ada pertanyaan lain. Apakah orang yang mengetahui PIN pasti merupakan pemilik rekening? Apakah transaksi yang berhasil secara teknis selalu dapat dianggap sah? Jangan terburu-buru mencari jawaban. Simpan jawaban awalmu karena kita akan memeriksanya kembali setelah memahami beberapa konsep dasar.

Perkiraan durasi: 45–55 detik.

---

## Slide 3 — Apa Itu Filsafat?

Secara sederhana, filsafat adalah kegiatan berpikir secara mendalam, kritis, dan teratur tentang dasar suatu persoalan. Ketika melihat transaksi ATM berhasil, kita dapat berhenti pada fakta bahwa uang berhasil keluar. Namun, filsafat mengajak kita melanjutkan pertanyaan. Mengapa transaksi itu dianggap berhasil? Apa dasar untuk menyatakan pengguna berhak melakukan transaksi? Asumsi apa yang digunakan oleh sistem? Filsafat bukan bertujuan membuat masalah menjadi rumit. Filsafat membantu kita menemukan hal-hal yang sebelumnya diterima begitu saja tanpa diperiksa.

Perkiraan durasi: 45–55 detik.

---

## Slide 4 — Apa Itu Filsafat Ilmu?

Ilmu menghasilkan pengetahuan melalui cara yang dapat dijelaskan dan diperiksa. Filsafat ilmu mempelajari dasar dari kegiatan tersebut. Ada tiga pertanyaan utama. Pertama, apa yang dipelajari? Kedua, bagaimana kita mengetahui atau membuktikannya? Ketiga, untuk apa pengetahuan itu digunakan? Ketiga pertanyaan ini nantinya akan kita pelajari dengan istilah ontologi, epistemologi, dan aksiologi. Untuk sekarang, cukup pahami pola pertanyaannya: apa, bagaimana kita tahu, dan untuk apa. Pola ini akan membantu kita menilai pengetahuan serta teknologi secara lebih teratur.

Perkiraan durasi: 45–55 detik.

Catatan pengucapan: ontologi dibaca *on-to-lo-gi*, epistemologi dibaca *e-pis-te-mo-lo-gi*, dan aksiologi dibaca *ak-si-o-lo-gi*.

---

## Slide 5 — Apa Itu Filsafat Ilmu Komputer?

Filsafat Ilmu Komputer menggunakan pertanyaan filosofis untuk memahami komputasi dan sistem komputer. Kita dapat mempertanyakan data, informasi, algoritma, program, perangkat keras, perangkat lunak, dan hubungan di antara semuanya. Misalnya, bagaimana data mewakili keadaan nyata? Bagaimana kita mengetahui sebuah program bekerja dengan benar? Apa yang dapat dan tidak dapat dilakukan komputer? Untuk siapa sistem dibuat dan apa dampaknya? Filsafat Ilmu Komputer tidak menggantikan kemampuan teknis. Ia membantu engineer memahami dasar, tujuan, asumsi, batas, dan konsekuensi dari keputusan teknis yang dibuat.

Perkiraan durasi: 50–60 detik.

---

## Slide 6 — Teknis dan Filosofis: Apa Bedanya?

Sekarang kita bedakan dua jenis pertanyaan. Pertanyaan teknis membahas cara membuat, menjalankan, mengukur, atau memperbaiki sistem. Pada ATM, contohnya adalah: bagaimana mesin membaca kartu, memeriksa PIN, dan memproses transaksi? Pertanyaan filosofis memeriksa makna, dasar bukti, asumsi, tujuan, batas, atau dampak. Contohnya: apa dasar untuk menyatakan transaksi itu sah? Pertanyaan teknis dan filosofis tidak saling meniadakan. Engineer memerlukan keduanya. Sistem perlu bekerja dengan benar, tetapi sistem juga harus diarahkan untuk menyelesaikan masalah yang tepat dan dapat dipertanggungjawabkan.

Perkiraan durasi: 50–60 detik.

---

## Slide 7 — Terapkan dan Simpulkan

Mari kembali ke kasus awal. ATM menerima kartu dan PIN yang benar, kemudian transaksi berhasil. Kita sekarang dapat mengatakan bahwa sistem bekerja sesuai aturan teknis yang diberikan. Namun, keberhasilan teknis itu belum otomatis membuktikan identitas pengguna atau keabsahan transaksi. Dari pertemuan ini, ingatlah perbedaannya. Pertanyaan teknis membahas bagaimana sistem bekerja. Pertanyaan filosofis memeriksa dasar, makna, tujuan, batas, dan dampaknya. Sekarang buatlah satu pertanyaan teknis dan satu pertanyaan filosofis tentang ATM. Pada pertemuan berikutnya, kita akan membahas bagaimana sebuah dugaan dapat menjadi pengetahuan yang dapat dipertanggungjawabkan.

Perkiraan durasi: 45–55 detik.

---

## Rancangan perilaku pemutar audio

1. Saat halaman dibuka, audio tidak langsung berbunyi.
2. Setiap slide memiliki tombol **Dengarkan penjelasan**.
3. Setelah tombol ditekan, status berubah menjadi **Jeda** dan mode audio menjadi aktif.
4. Tombol **Berikutnya** atau **Sebelumnya** menghentikan audio lama dan memutar audio slide tujuan.
5. Jika mahasiswa menekan **Jeda**, perpindahan slide tidak memutar audio otomatis sampai audio diaktifkan kembali.
6. Sediakan tombol **Ulangi**, pengaturan kecepatan, durasi, dan transkrip.
7. Ketika audio selesai, slide tidak berpindah sendiri agar mahasiswa tetap mengendalikan kecepatan belajar.
8. Mode presentasi dosen dapat menonaktifkan audio otomatis tanpa menghilangkan tombol pemutar.

