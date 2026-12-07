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

## Slide 2 — Ontologi: Objek Material dan Objek Formal

Ontologi menanyakan apa yang ada dan apa yang menjadi objek kajian suatu ilmu. Di sini kita perlu membedakan objek material dan objek formal. Objek material adalah hal yang dikaji. Dalam ilmu komputer, contohnya data, informasi, algoritma, program, perangkat keras, komputasi, dan sistem komputer. Objek formal adalah sudut pandang yang digunakan untuk mengkajinya. Pada pertemuan ini, kita melihat bagaimana data direpresentasikan dan diproses melalui algoritma, program, serta sistem komputasi. Jadi ingatlah: objek material menjawab apa yang dikaji, sedangkan objek formal menjawab dari sudut pandang apa objek itu dikaji.

Perkiraan durasi: 50–60 detik.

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

Mari kita terapkan pada sistem absensi berbasis sensor. Sensor membaca identitas, program menjalankan aturan, lalu sistem menyimpan hasil kehadiran. Data identitas, informasi kehadiran, algoritma, program, sensor, dan keseluruhan sistem merupakan objek material karena semuanya menjadi hal yang dikaji. Lalu apa objek formalnya? Objek formalnya adalah sudut pandang kita ketika menelaah bagaimana unsur-unsur tersebut direpresentasikan, diproses, dan dihubungkan untuk menghasilkan informasi kehadiran. Sekarang pilih dua objek material, jelaskan sudut pandang formalnya, kemudian bedakan unsur abstrak dan fisiknya.

Perkiraan durasi: 45–55 detik.

---

## Slide 7 — Rangkuman, Exit Ticket, dan Jembatan

Mari kita simpulkan. Ontologi bertanya tentang apa yang ada dan menjadi objek kajian. Objek material menjawab apa yang dikaji, sedangkan objek formal menjawab dari sudut pandang apa objek itu dikaji. Ilmu komputer mengkaji unsur abstrak dan fisik serta hubungan keduanya dalam proses komputasi. Untuk exit ticket, pilih satu sistem komputer. Sebutkan dua objek materialnya, jelaskan sudut pandang formalnya, lalu hubungkan satu unsur abstrak dengan satu unsur fisik. Pada pertemuan berikutnya kita akan bertanya: bagaimana kita memperoleh dan membenarkan pengetahuan tentang objek-objek itu?

Perkiraan durasi: 45–55 detik.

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
