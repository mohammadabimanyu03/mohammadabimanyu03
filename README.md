# Portofolio Mohammad Abimanyu Fargaf

Website portofolio satu halaman dengan HTML, CSS, dan JavaScript. Dibuat agar mudah dipublikasikan melalui GitHub Pages.

## Fitur
- Desain modern, minimalis, profesional
- Warna navy, putih, dan cyan
- Font Poppins untuk judul dan Inter untuk isi
- Responsif untuk laptop dan HP
- Tombol bahasa Indonesia / Inggris
- Navigasi satu halaman
- Kartu proyek dengan jendela detail
- Tombol unduh CV
- Kontak melalui email (`mailto:`)

## Cara menjalankan di komputer
1. Ekstrak folder proyek.
2. Buka folder `portfolio-abimanyu` di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server, atau buka langsung di browser.

## Bagian yang wajib kamu ganti
1. `assets/images/profile.jpg` — foto profil kamu.
2. `assets/images/project-pc.jpg` — foto dokumentasi maintenance PC.
3. `assets/images/project-lan.jpg` — foto dokumentasi crimping LAN.
4. `assets/images/project-cctv.jpg` — foto dokumentasi CCTV.
5. `assets/documents/CV-Abimanyu.pdf` — file CV kamu.
6. Ganti `emailkamu@example.com` di `index.html` dengan email profesional kamu.
7. Ganti `github.com/username` dan tautan LinkedIn dengan akun milikmu.
8. Tambahkan PDF portofolio dan tombol unduhnya jika file PDF sudah tersedia.

## Menambahkan tombol unduh portofolio PDF
Di `index.html`, cari tombol unduh CV pada bagian Home. Duplikasikan elemen tombol tersebut dan ubah menjadi:
```html
<a class="btn btn-outline" href="assets/documents/Portofolio-Abimanyu.pdf" download>
  Unduh Portofolio <span>↓</span>
</a>
```
Simpan PDF dengan nama `Portofolio-Abimanyu.pdf` di folder `assets/documents/`.

## Aturan gambar
- Gunakan foto milik sendiri atau dokumentasi yang boleh digunakan.
- Kompres setiap gambar hingga maksimal 500 KB.
- Gunakan format JPG atau WebP.
- Pertahankan nama file yang dipakai di HTML atau ubah juga `src` pada HTML.

## Publikasi GitHub Pages
1. Buat repository publik bernama `USERNAME.github.io` (ganti USERNAME dengan username GitHub kamu).
2. Unggah seluruh isi folder proyek ke root repository.
3. Buka Settings → Pages.
4. Pada Build and deployment, pilih `Deploy from a branch`.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu deployment selesai dan buka `https://USERNAME.github.io`.

## Catatan
- Jangan memasukkan alamat rumah, nomor identitas, atau informasi pribadi sensitif.
- Persentase skill adalah ilustrasi awal; sesuaikan dengan kemampuan sebenarnya.
- Form kontak saat ini menggunakan `mailto:` dan tidak menyimpan pesan ke server.
- GitHub Pages menyediakan HTTPS untuk domain `github.io`.
