# Naskah Audio Pertemuan 12

## Integrasi Hardware dan Software dalam Perancangan Solusi Sistem

Naskah ini digunakan sebagai penjelasan mandiri untuk setiap slide. Audio tidak perlu diputar otomatis saat halaman pertama kali dibuka. Setelah mahasiswa menekan **Putar audio**, perpindahan slide dapat melanjutkan audio secara otomatis.

Gaya suara: dosen yang ramah, jelas, tenang, dan mengajak berpikir. Gunakan tempo sedang serta jeda singkat setelah pertanyaan.

---

## Slide 1 — Orientasi: Dari Model ke Komponen

Selamat datang pada pertemuan kedua belas. Pada pertemuan lalu kita sudah menyusun abstraksi, representasi, dan model dari kasus penyiraman tanaman. Kita menyusunnya menjadi urutan masalah, kebutuhan, input, process, dan output. Hari ini kita melangkah lebih jauh. Model itu akan mulai kita terjemahkan menjadi fungsi perangkat keras dan perangkat lunak. Kita akan belajar mengidentifikasi komponen yang diperlukan, menyusun hubungan input, process, dan output, serta membandingkan lebih dari satu alternatif solusi.

Perkiraan durasi: 45–55 detik.

---

## Slide 2 — Kasus Dilanjutkan: Penyiraman Tanaman

Mari kita ingat kembali kasus penyiraman tanaman. Masalahnya, penyiraman masih berdasarkan perkiraan waktu. Kebutuhannya, mengetahui kapan tanah memerlukan penyiraman. Input-nya adalah kondisi kelembapan tanah. Process-nya adalah menentukan perlu atau tidak perlu menyiram berdasarkan aturan. Output-nya adalah informasi atau tindakan penyiraman. Sekarang pertanyaan kita berubah. Fungsi perangkat keras dan perangkat lunak apa yang sebenarnya diperlukan untuk mewujudkan model itu? Inilah yang akan kita bahas.

Perkiraan durasi: 45–55 detik.

---

## Slide 3 — Dari Kebutuhan ke Fungsi Hardware

Langkah pertama, jangan langsung bertanya merek sensor apa. Tanyakan dulu fungsi apa yang dibutuhkan sistem. Sistem perlu membaca kondisi tanah, maka dibutuhkan fungsi input. Sistem perlu mengolah aturan, maka dibutuhkan fungsi process. Sistem perlu memberi informasi atau tindakan, maka dibutuhkan fungsi output. Fungsi-fungsi inilah yang kemudian diwujudkan oleh perangkat keras dan perangkat lunak. Perangkat keras menangani bagian fisik dari sistem. Untuk input, perangkat memperoleh data dari lingkungan. Untuk process, perangkat menjalankan instruksi. Untuk output, perangkat menampilkan informasi atau melakukan tindakan. Ingat, perangkat keras dipilih karena fungsinya sesuai kebutuhan, bukan karena lebih canggih.

Perkiraan durasi: 50–60 detik.

---

## Slide 4 — Fungsi Software dalam Solusi

Selanjutnya perangkat lunak. Perangkat lunak mengatur bagaimana data diproses dan bagaimana keputusan diambil. Tugasnya antara lain membaca atau menerima data input, menerapkan aturan atau algoritma, menentukan keputusan berdasarkan kondisi, dan mengirim perintah ke output atau aktuator. Yang penting, perangkat lunak harus sesuai dengan kemampuan perangkat keras yang digunakan. Keduanya tidak boleh dirancang sendiri-sendiri.

Perkiraan durasi: 40–50 detik.

---

## Slide 5 — Integrasi Hardware–Software

Sekarang kita lihat bagaimana keduanya bekerja sama. Perangkat keras memperoleh data, perangkat lunak mengolahnya, lalu perangkat keras menjalankan hasil keputusan. Pada kasus penyiraman, alurnya kira-kira begini: kondisi tanah dibaca sensor, menjadi data, lalu diolah program atau aturan, menghasilkan keputusan, lalu dikirim ke indikator atau pompa. Jika satu bagian saja tidak sesuai, keseluruhan solusi bisa gagal memenuhi kebutuhan. Karena itu yang kita rancang adalah sebuah sistem, bukan sekadar kumpulan komponen.

Perkiraan durasi: 45–55 detik.

---

## Slide 6 — Penerapan: Dua Alternatif Solusi

Satu kebutuhan bisa diwujudkan dengan tingkat otomatisasi yang berbeda. Alternatif pertama, sistem membantu manusia. Sistem membaca kondisi tanah dan memberi pemberitahuan perlu disiram, tetapi manusia tetap yang menyiram. Alternatif kedua, sistem lebih otomatis. Sistem membaca kondisi, memutuskan, lalu mengaktifkan dan menghentikan penyiraman sendiri. Perlu diingat, otomatis tidak selalu berarti lebih baik. Otomatisasi menambah komponen, kompleksitas, biaya, dan kemungkinan kegagalan. Pertanyaan yang benar adalah: solusi mana yang paling sesuai dengan kebutuhan dan keterbatasan? Coba rancang dua alternatif, lalu tuliskan input, process, hardware, dan output masing-masing beserta kelebihan dan keterbatasannya.

Perkiraan durasi: 50–60 detik.

---

## Slide 7 — Rangkuman, Exit Ticket, dan Jembatan

Mari kita simpulkan. Kebutuhan menjadi dasar perancangan solusi. Perangkat keras dipilih berdasarkan fungsi fisik yang diperlukan. Perangkat lunak mewujudkan aturan dan mengendalikan kerja sistem. Keduanya harus terintegrasi dalam alur input, process, dan output. Satu masalah dapat memiliki lebih dari satu alternatif solusi, dan tingkat otomatisasi serta peran manusia adalah bagian dari rancangan. Sekarang, buatlah satu exit ticket: sebutkan satu kelebihan dan satu keterbatasan dari solusi otomatis. Pada pertemuan berikutnya, kita akan belajar menilai dan membandingkan alternatif solusi secara lebih sistematis. Sampai jumpa.

Perkiraan durasi: 50–60 detik.

---

## Pemetaan ke slide aplikasi

Pertemuan 12 di aplikasi memakai 7 slide, sehingga narasi di atas bersifat satu-ke-satu dengan slide.

## Rancangan perilaku pemutar audio

1. Saat halaman dibuka, audio tidak langsung berbunyi.
2. Tombol **Putar audio** mengaktifkan mode audio pada slide aktif.
3. **Berikutnya** / **Sebelumnya** / pilih slide langsung menghentikan audio lama dan memutar audio slide tujuan.
4. **Jeda** mempertahankan posisi waktu; menekan putar melanjutkan dari posisi itu.
5. Saat mode audio aktif dan satu file selesai, slide maju satu langkah dan memutar file berikutnya.
6. Pada slide terakhir, audio berhenti dan mode audio nonaktif.
7. Keluar dari modul menghentikan dan melepaskan audio.
8. Audio yang hilang atau tertahan menampilkan pesan yang terlihat tetapi tidak fatal.
