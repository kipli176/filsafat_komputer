# Naskah Audio Pertemuan 7

## Hakikat Komputasi, Algoritma, Program, Software, dan Hardware

Naskah ini digunakan sebagai penjelasan mandiri untuk setiap slide. Audio tidak perlu diputar otomatis saat halaman pertama kali dibuka. Setelah mahasiswa menekan **Putar audio**, perpindahan slide dapat melanjutkan audio secara otomatis.

Gaya suara: dosen yang ramah, jelas, tenang, dan mengajak berpikir. Gunakan tempo sedang serta jeda singkat setelah pertanyaan.

---

## Slide 1 — Orientasi: Dari Solusi ke Proses yang Dapat Dijalankan

Selamat datang pada pertemuan ketujuh. Pada pertemuan lalu kita belajar bahwa science membantu kita memahami dan menjelaskan, sedangkan engineering membantu kita merancang dan mewujudkan solusi. Hari ini kita melihat lebih dekat satu hal yang penting. Bagaimana sebuah persoalan diterjemahkan menjadi proses yang benar-benar dapat dijalankan oleh sistem komputer? Kita akan memahami lima istilah yang saling berkaitan: komputasi, algoritma, program, perangkat lunak, dan perangkat keras.

Perkiraan durasi: 45–55 detik.

---

## Slide 2 — Kasus: Lampu Otomatis

Mari kita mulai dari kasus lampu otomatis. Kebutuhannya, lampu menyala ketika gelap dan mati ketika terang. Tetapi sistem komputer tidak cukup diberi perintah yang samar seperti pokoknya nyalakan kalau gelap. Kita harus menentukan secara jelas masukan, aturan keputusan, tindakan, dan perangkat yang menjalankannya. Masalahnya: kapan lampu harus menyala? Input-nya: nilai cahaya dari sensor. Aturannya: jika nilai menunjukkan gelap, nyalakan lampu. Output-nya: lampu menyala atau mati.

Perkiraan durasi: 40–50 detik.

---

## Slide 3 — Algoritma dan Program

Sekarang kita kenali dua istilah yang sering tertukar, yaitu algoritma dan program. Algoritma adalah aturan atau langkah terstruktur untuk menyelesaikan suatu persoalan. Sifatnya abstrak, dan tidak harus langsung berupa kode program. Program adalah terjemahan logika itu menjadi instruksi yang dapat dijalankan komputer. Algoritma yang sama bisa diimplementasikan dengan bahasa atau program yang berbeda. Jadi, program adalah salah satu bentuk implementasi dari solusi yang abstrak.

Perkiraan durasi: 40–50 detik.

---

## Slide 4 — Program, Software, dan Hardware

Mari kita perjelas perbedaan program, perangkat lunak, dan perangkat keras. Program adalah kumpulan instruksi untuk menjalankan tugas tertentu. Perangkat lunak atau software bisa mencakup satu atau lebih program beserta komponen pendukungnya. Perangkat keras atau hardware adalah perangkat fisik yang menjalankan dan berinteraksi dengan lingkungan. Sensor menerima masukan, prosesor menjalankan instruksi, memori menyimpan data, dan aktuator atau lampu menghasilkan tindakan. Ketiganya bekerja dalam satu kesatuan.

Perkiraan durasi: 45–55 detik.

---

## Slide 5 — Komputasi dan Rantainya

Apa itu komputasi? Secara sederhana, komputasi adalah proses pengolahan informasi atau data berdasarkan aturan tertentu untuk menghasilkan suatu hasil. Dalam sistem nyata, komputasi menghubungkan input, proses, dan output. Kita bisa melihatnya sebagai satu rantai yang saling terhubung. Masalah atau kebutuhan, lalu algoritma sebagai solusi abstrak, lalu program atau software sebagai implementasi instruksi, lalu hardware yang menjalankan dan berinteraksi, dan akhirnya output atau hasil. Setiap mata rantai bergantung pada yang lain.

Perkiraan durasi: 45–55 detik.

---

## Slide 6 — Penerapan: Uraikan Sistem Lampu Otomatis

Sekarang coba uraikan sistem lampu otomatis dengan alur yang jelas. Gunakan panduan berikut. Input: apa yang dibaca sistem? Algoritma: aturan keputusan apa yang digunakan? Program: bagaimana aturan itu diwujudkan sebagai instruksi? Hardware: perangkat apa yang menerima, memproses, dan melakukan tindakan? Output: hasil apa yang diharapkan pengguna? Setelah itu, jelaskan mana yang bersifat abstrak dan mana yang bersifat fisik. Terakhir, jawab pertanyaan penting: apa yang terjadi jika salah satu bagian tidak sesuai dengan kebutuhan?

Perkiraan durasi: 50–60 detik.

---

## Slide 7 — Rangkuman, Exit Ticket, dan Jembatan ke UTS

Mari kita simpulkan. Komputasi adalah proses pengolahan berdasarkan aturan untuk menghasilkan hasil. Algoritma adalah solusi atau langkah yang abstrak. Program atau software adalah implementasi instruksi dari solusi itu. Hardware adalah perangkat fisik yang menjalankan dan berinteraksi dengan lingkungan. Sekarang, buatlah satu exit ticket: jelaskan dengan satu contoh hubungan dari masalah, ke algoritma, ke program, ke hardware, dan akhirnya ke output. Pada pertemuan berikutnya, kita akan menghadapi ujian tengah semester untuk materi pertemuan satu sampai tujuh. Selamat belajar, dan sampai jumpa.

Perkiraan durasi: 50–60 detik.

---

## Pemetaan ke slide aplikasi

Pertemuan 7 di aplikasi memakai 7 slide, sehingga narasi di atas bersifat satu-ke-satu dengan slide.

## Rancangan perilaku pemutar audio

1. Saat halaman dibuka, audio tidak langsung berbunyi.
2. Tombol **Putar audio** mengaktifkan mode audio pada slide aktif.
3. **Berikutnya** / **Sebelumnya** / pilih slide langsung menghentikan audio lama dan memutar audio slide tujuan.
4. **Jeda** mempertahankan posisi waktu; menekan putar melanjutkan dari posisi itu.
5. Saat mode audio aktif dan satu file selesai, slide maju satu langkah dan memutar file berikutnya.
6. Pada slide terakhir, audio berhenti dan mode audio nonaktif.
7. Keluar dari modul menghentikan dan melepaskan audio.
8. Audio yang hilang atau tertahan menampilkan pesan yang terlihat tetapi tidak fatal.
