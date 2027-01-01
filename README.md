# Elzan Creative · GitHub Pages v3

Portofolio mengikuti proyek gambar publik di tab [Work milik Brama](https://www.behance.net/bramaputraa). Salinan awal berisi 10 proyek dan 202 gambar, termasuk 12 gambar PRICEBOOK. Pengunjung bisa membuka satu sampul untuk menjelajahi seluruh galeri proyek itu.

## Pasang satu kali

1. Ekstrak ZIP. Jika memperbarui versi 2, simpan salinan versi lama dan tarik perubahan terbaru dari GitHub lebih dahulu. Gunakan repositori website yang sama agar alamat situs tetap sama.
2. Untuk repositori yang sudah ada, buka **Settings → Pages → Build and deployment → Source** lalu pilih **GitHub Actions**. Bila repositori masih kosong, buat commit awal berisi README terlebih dahulu agar pengaturan tersedia.
3. Salin **isi** ZIP langsung ke akar repositori. File `index.html`, folder `assets`, `sync`, dan `.github` harus sejajar. Untuk versi 2, ganti folder aset situs lama dengan yang baru. Pertahankan `CNAME` jika memakai domain sendiri. Jangan timpa folder `.git` atau alur kerja lain. Di Finder, tekan **Command + Shift + .** untuk melihat folder tersembunyi.
4. Melalui GitHub Desktop, pastikan daftar perubahan mencakup `.github/workflows/behance.yml`. Pilih **Commit** lalu **Push origin** ke cabang utama. Jika mengunggah lewat browser, periksa bahwa file tersebut muncul di GitHub. Jika terlewat, gunakan **Add file → Create new file** dengan nama lengkap `.github/workflows/behance.yml` dan salin isinya dari ZIP.
5. Di tab **Actions → Portofolio Behance**, tunggu sampai langkah **publish** berhasil. Buka alamat di **Settings → Pages**. Saat pertama diunggah, versi di dalam ZIP langsung digunakan meskipun Behance sedang meminta verifikasi. Jika Pages baru diaktifkan setelah unggahan, jalankan ulang proses **push** lewat **Re-run all jobs**.
6. Untuk menguji pembacaan Behance sekarang, pilih **Actions → Portofolio Behance → Run workflow** di cabang utama. Buka log **prepare** untuk melihat jumlah proyek dan gambar. Periksa status ini juga jika karya belum berubah.

GitHub Actions perlu diizinkan berjalan dan menyimpan perubahan ke cabang utama. Jika aturan cabang mengharuskan pull request, gunakan cara manual di bawah dan ajukan perubahan sesuai aturan repositori. Tidak perlu menyimpan kata sandi, cookie, atau token Behance.

## Cara pembaruan bekerja

- Pemeriksaan dijadwalkan setiap enam jam, sekitar pukul 01.17, 07.17, 13.17, dan 19.17 WIB. GitHub dapat menunda eksekusi. Di repo publik yang tidak aktif selama 60 hari, cek apakah jadwal perlu diaktifkan kembali melalui **Actions → Portofolio Behance → Enable workflow**.
- Setiap pemeriksaan membaca urutan proyek, judul, tanggal, sampul, dan daftar URL gambar dalam setiap proyek. Galeri diunduh ulang jika URL sampul, URL gambar, urutan atau jumlah gambar berubah. Jika Behance mengganti isi gambar di URL yang sama persis, perubahan itu bisa terlewat.
- Sistem membandingkan daftar karya dua kali. Hasil yang lolos pemeriksaan disimpan oleh bot GitHub jika ada perubahan. Hanya `index.html`, `assets`, dan `CNAME` bila ada yang diterbitkan. Pengunjung memuat gambar langsung dari website.
- Galeri mengikuti proyek yang dihapus atau tidak lagi publik setelah pemeriksaan berhasil. File yang pernah diunggah tetap ada dalam riwayat Git. Untuk materi sensitif, segera periksa dan hapus juga salinan yang sudah dipublikasikan.
- Pembaruan mencakup gambar proyek publik. Bio, statistik, komentar, video tertanam dan proyek privat tidak disalin. Proyek yang hanya berisi video, perubahan struktur halaman, verifikasi manusia, galeri kosong, gambar yang gagal diunduh atau ukuran yang tidak didukung dapat menghentikan sinkronisasi. Website mempertahankan hasil terakhir yang berhasil diterbitkan. Tautan **Profil Behance** tetap tersedia.

## Jika ada CAPTCHA atau pembaruan gagal

Pada komputer dengan Google Chrome dan Node.js 24, tarik versi terbaru repositori. Buka terminal dari akar repo dan jalankan perintah berikut satu per satu.

```sh
cd sync
npm ci --ignore-scripts
npm run manual
npm test
```

Chrome akan membuka halaman publik. Selesaikan verifikasi jika muncul, lalu tunggu proses selesai. Jika berhasil, periksa `index.html` dan galeri. Simpan perubahan pada `index.html`, `assets`, dan `sync/portfolio.json` lewat **Commit** dan **Push origin**. Unggahan ini menerbitkan salinan lokal tanpa membaca ulang Behance. Jika gagal, jangan unggah perubahan parsial.

Jika lebih dari 30% proyek sebelumnya hilang sekaligus dan jumlahnya lebih dari satu, proses berhenti untuk mencegah penghapusan akibat halaman yang belum termuat. Setelah memastikan perubahan di Behance memang benar, jalankan `npm run manual -- --confirm-removals`. Daftar kosong selalu ditolak.

## Untuk pengelola website

Versi ini meneruskan tampilan situs Next.js dalam paket statis untuk GitHub Pages. Komponen React di `sync/src` dirender dengan esbuild, tanpa server Next.js. Jalankan `npm run build` dan `npm test` dari `sync` setelah mengubah komponen atau harga. Jangan menyunting HTML hasil build langsung karena akan dibuat ulang. Folder `assets/covers` dan `assets/galeri` dikelola sepenuhnya oleh skrip. Simpan aset tambahan di tempat lain.

Panduan GitHub tentang [penerbitan Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) dan [jadwal pemeriksaan](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule).
