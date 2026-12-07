# Naskah Audio Pertemuan 3

## Landasan Ontologis Ilmu Komputer

Naskah ini digunakan sebagai penjelasan mandiri untuk setiap slide. Audio tidak perlu diputar otomatis saat halaman pertama kali dibuka. Setelah mahasiswa menekan **Putar audio**, perpindahan slide dapat melanjutkan audio secara otomatis.

Gaya suara: dosen yang ramah, jelas, tenang, dan mengajak berpikir. Gunakan tempo sedang serta jeda singkat setelah pertanyaan.

---

## Slide 1 — Orientasi: Apa Objek Kajian Ilmu Komputer?

Selamat datang pada pertemuan ketiga. Pada pertemuan lalu kita membahas bagaimana suatu klaim dapat dipertanggungjawabkan. Hari ini pertanyaannya berubah arah. Kita bertanya: apa sebenarnya yang kita pelajari dalam ilmu komputer? Pertanyaan tentang apa yang ada, dan apa yang menjadi objek kajian, membawa kita ke sebuah istilah penting, yaitu ontologi. Pada pertemuan ini kita akan memahami ontologi dengan bahasa sederhana, mengenali objek kajian ilmu komputer, serta membedakan objek yang bersifat abstrak dari objek yang bersifat fisik.

Perkiraan durasi: 45–55 detik.

Catatan pengucapan: ontologi dibaca *on-to-lo-gi*.

---

## Slide 2 — Apa Itu Ontologi?

Ontologi menjawab pertanyaan yang tampak sederhana tetapi dalam: apa yang sebenarnya ada, atau menjadi objek yang kita bicarakan? Dalam filsafat ilmu, ontologi menanyakan apa objek kajian suatu ilmu. Dalam ilmu komputer, jawabannya ternyata tidak sesederhana menyebut komputer sebagai benda. Ketika kita berbicara tentang sebuah sistem, kita tidak hanya berbicara tentang mesinnya. Kita juga berbicara tentang data, informasi, algoritma, program, dan proses komputasi yang ada di dalamnya.

Perkiraan durasi: 40–50 detik.

---

## Slide 3 — Data dan Informasi

Mari kita bedakan dua istilah yang sering dianggap sama, yaitu data dan informasi. Data adalah catatan atau representasi yang dapat diproses, misalnya angka saldo atau nomor identitas kartu. Informasi adalah data yang sudah diberi konteks atau makna bagi pengguna atau sistem. Contohnya, angka lima ratus ribu adalah data. Tetapi kalimat saldo tersedia lima ratus ribu rupiah adalah informasi, karena angka itu sudah diberi makna dalam konteks rekening. Jadi, data menjadi informasi ketika diberi makna.

Perkiraan durasi: 40–50 detik.

---

## Slide 4 — Algoritma, Program, Komputasi

Selanjutnya ada beberapa istilah yang saling berkaitan. Algoritma adalah aturan atau langkah logis untuk menyelesaikan suatu persoalan. Program adalah implementasi aturan itu dalam bentuk instruksi yang dapat dijalankan komputer. Satu algoritma bisa diwujudkan menjadi program yang berbeda-beda. Komputasi adalah proses pengolahan berdasarkan aturan untuk menghasilkan suatu hasil. Dan sistem komputer adalah kesatuan komponen yang menerima input, memproses, menyimpan, dan menghasilkan output. Semua istilah ini menunjuk ke objek yang nyata dipelajari dalam ilmu komputer.

Perkiraan durasi: 45–55 detik.

---

## Slide 5 — Abstrak dan Fisik

Sekarang kita bedakan dua sifat objek. Objek fisik adalah yang dapat diwujudkan sebagai perangkat, misalnya sensor, prosesor, layar, kartu, kabel, atau mesin. Objek abstrak adalah konsep atau struktur, seperti data, algoritma, aturan, dan program sebagai susunan instruksi. Keduanya tidak terpisah. Objek abstrak membutuhkan implementasi fisik agar dapat dijalankan pada sistem yang nyata. Sebaliknya, perangkat fisik menjadi berguna ketika menjalankan objek abstrak tersebut. Inilah hubungan yang penting dalam sebuah sistem.

Perkiraan durasi: 45–55 detik.

---

## Slide 6 — Penerapan: Sistem Absensi Berbasis Sensor

Mari kita terapkan pada sebuah sistem absensi berbasis sensor. Sensor membaca identitas atau kondisi tertentu. Data hasil pembacaan dikirim ke sistem. Program menjalankan aturan untuk menentukan pencatatan. Perangkat menyimpan atau menampilkan hasilnya. Sekarang coba identifikasi di bagian mana data, informasi, algoritma, program, dan perangkat keras berada. Untuk membantu, gunakan panduan ini. Perangkat keras: perangkat apa yang bekerja? Data: apa yang dicatat atau dibaca? Informasi: makna apa yang diperoleh? Algoritma: aturan keputusan apa yang digunakan? Program: bagaimana aturan itu diwujudkan agar dapat dijalankan?

Perkiraan durasi: 50–60 detik.

---

## Slide 7 — Rangkuman, Exit Ticket, dan Jembatan

Mari kita simpulkan. Ontologi bertanya tentang apa yang menjadi objek kajian. Ilmu komputer ternyata tidak hanya membahas mesin fisik. Objek kajiannya mencakup data, informasi, algoritma, program, komputasi, dan sistem komputer. Objek yang abstrak dan objek yang fisik saling berhubungan dalam sistem yang nyata. Sekarang, buatlah satu exit ticket: sebutkan satu objek abstrak dan satu objek fisik pada sebuah sistem komputer, lalu jelaskan hubungan di antara keduanya. Pada pertemuan berikutnya, kita akan bertanya lebih lanjut: bagaimana kita memperoleh dan membenarkan pengetahuan tentang objek-objek itu? Sampai jumpa.

Perkiraan durasi: 50–60 detik.

---

## Pemetaan ke slide aplikasi

Pertemuan 3 di aplikasi memakai 7 slide, sehingga narasi di atas bersifat satu-ke-satu dengan slide.

## Rancangan perilaku pemutar audio

1. Saat halaman dibuka, audio tidak langsung berbunyi.
2. Tombol **Putar audio** mengaktifkan mode audio pada slide aktif.
3. **Berikutnya** / **Sebelumnya** / pilih slide langsung menghentikan audio lama dan memutar audio slide tujuan.
4. **Jeda** mempertahankan posisi waktu; menekan putar melanjutkan dari posisi itu.
5. Saat mode audio aktif dan satu file selesai, slide maju satu langkah dan memutar file berikutnya.
6. Pada slide terakhir, audio berhenti dan mode audio nonaktif.
7. Keluar dari modul menghentikan dan melepaskan audio.
8. Audio yang hilang atau tertahan menampilkan pesan yang terlihat tetapi tidak fatal.
