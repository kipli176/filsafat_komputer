# Naskah Audio Pertemuan 9

## Hardware dan Software sebagai Satu Kesatuan Sistem Komputer

Naskah ini digunakan sebagai penjelasan mandiri untuk setiap slide. Audio tidak perlu diputar otomatis saat halaman pertama kali dibuka. Setelah mahasiswa menekan **Putar audio**, perpindahan slide dapat melanjutkan audio secara otomatis.

Gaya suara: dosen yang ramah, jelas, tenang, dan mengajak berpikir. Gunakan tempo sedang serta jeda singkat setelah pertanyaan.

---

## Slide 1 — Orientasi: Sesudah UTS, Mulai dari Sistem

Selamat datang pada pertemuan kesembilan. Setelah ujian tengah semester, kita memasuki bagian baru dari mata kuliah ini. Pertemuan satu sampai tujuh memberi kita dasar tentang ilmu, komputasi, algoritma, program, perangkat keras, dan perangkat lunak. Mulai sekarang, fokus kita bergeser pada analisis persoalan sistem komputer. Kita tidak lagi melihat perangkat keras dan perangkat lunak sebagai bagian yang berdiri sendiri. Pertanyaan utamanya adalah: bagaimana semua komponen bekerja bersama untuk memenuhi kebutuhan?

Perkiraan durasi: 45–55 detik.

---

## Slide 2 — Kasus: Lampu Teras Otomatis

Mari kita gunakan kasus lampu teras otomatis. Kebutuhan penggunanya sederhana: lampu teras menyala otomatis ketika gelap. Sensor membaca kondisi cahaya. Sistem mengolah data dan menentukan tindakan. Lalu lampu menyala atau mati sesuai keputusan sistem. Pertanyaan yang ingin kita jawab adalah: bagian mana yang menjadi perangkat keras, perangkat lunak, data, proses, dan output? Dengan menjawabnya, kita melihat sistem sebagai satu kesatuan.

Perkiraan durasi: 40–50 detik.

---

## Slide 3 — Pola Input → Process → Output

Ada pola dasar yang membantu kita memahami sistem, yaitu input, process, dan output. Input adalah sesuatu yang diterima sistem dari pengguna atau lingkungan. Process adalah pengolahan berdasarkan aturan dan program. Output adalah hasil atau tindakan yang diberikan sistem. Pada sistem fisik, sensor sering menjadi input dan aktuator menjadi output. Sensor membantu sistem memperoleh masukan dari dunia fisik, misalnya cahaya, suhu, gerak, jarak, atau sidik jari.

Perkiraan durasi: 45–55 detik.

---

## Slide 4 — Data dan Algoritma di Tengah Sistem

Di antara input dan output, ada data dan algoritma. Data adalah representasi hasil pembacaan atau masukan yang dapat diproses. Algoritma atau aturan menentukan bagaimana data digunakan untuk mengambil keputusan. Program atau software mewujudkan aturan itu agar dapat dijalankan sistem. Contoh sederhananya: jika nilai cahaya berada di bawah batas tertentu, beri perintah menyalakan lampu. Jadi, data mengalir, aturan memutuskan, dan program mewujudkannya.

Perkiraan durasi: 45–55 detik.

---

## Slide 5 — Hardware dan Software Saling Membutuhkan

Perangkat keras dan perangkat lunak tidak bisa dipisahkan. Sensor tanpa program hanya menghasilkan sinyal tanpa keputusan. Program tanpa perangkat keras tidak bisa membaca kondisi fisik atau menyalakan lampu. Perangkat keras yang berbeda bisa membutuhkan cara pengendalian yang berbeda pula. Karena itu, kualitas sistem ditentukan oleh keterpaduan komponen, bukan oleh satu komponen saja. Aktuator, seperti relai, menghubungkan perintah program dengan lampu yang sebenarnya.

Perkiraan durasi: 45–55 detik.

---

## Slide 6 — Penerapan: Rantai dan Uji Pemahaman

Mari kita rangkai sistem lampu otomatis. Kebutuhan, lalu input atau sensor, lalu data, lalu proses atau algoritma, lalu software, lalu hardware atau aktuator, dan akhirnya output. Sekarang uji pemahamanmu. Jika sensor salah membaca cahaya, apa akibatnya? Jika algoritma memakai batas yang tidak sesuai, apa akibatnya? Jika program gagal menjalankan perintah, apa akibatnya? Jika aktuator atau lampu rusak, apa akibatnya? Semua pertanyaan ini menegaskan bahwa sistem harus dianalisis sebagai rangkaian hubungan.

Perkiraan durasi: 50–60 detik.

---

## Slide 7 — Rangkuman, Exit Ticket, dan Jembatan

Mari kita simpulkan. Sistem komputer adalah kesatuan komponen yang saling berhubungan. Pola input, process, dan output membantu kita melihat alur kerja sistem. Sensor dan aktuator menghubungkan sistem dengan lingkungan fisik. Data, algoritma, software, dan hardware harus bekerja terpadu. Dan yang terpenting, sistem dinilai dari kemampuannya memenuhi kebutuhan pengguna. Sekarang, buatlah satu exit ticket: pilih satu sistem otomatis, lalu tuliskan kebutuhan, input, proses, dan output-nya. Pada pertemuan berikutnya, kita akan membahas bahwa sebelum memilih solusi, kita harus memahami masalah dan kebutuhan terlebih dahulu. Sampai jumpa.

Perkiraan durasi: 50–60 detik.

---

## Pemetaan ke slide aplikasi

Pertemuan 9 di aplikasi memakai 7 slide, sehingga narasi di atas bersifat satu-ke-satu dengan slide.

## Rancangan perilaku pemutar audio

1. Saat halaman dibuka, audio tidak langsung berbunyi.
2. Tombol **Putar audio** mengaktifkan mode audio pada slide aktif.
3. **Berikutnya** / **Sebelumnya** / pilih slide langsung menghentikan audio lama dan memutar audio slide tujuan.
4. **Jeda** mempertahankan posisi waktu; menekan putar melanjutkan dari posisi itu.
5. Saat mode audio aktif dan satu file selesai, slide maju satu langkah dan memutar file berikutnya.
6. Pada slide terakhir, audio berhenti dan mode audio nonaktif.
7. Keluar dari modul menghentikan dan melepaskan audio.
8. Audio yang hilang atau tertahan menampilkan pesan yang terlihat tetapi tidak fatal.
