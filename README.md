# T1H CINEMA - Aplikasi Console Reservasi Tiket Bioskop

Aplikasi berbasis terminal (console) menggunakan TypeScript untuk mencatat dan mengelola pemesanan tiket bioskop. Proyek ini dibuat untuk memenuhi tugas akhir (UAS) mata kuliah Pemrograman Dasar, Jurusan Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya tahun 2026.

## Informasi Proyek

| Keterangan | Detail |
| :--- | :--- |
| Nama Aplikasi | T1H CINEMA (Sistem Reservasi Tiket Bioskop) |
| Mata Kuliah | Pemrograman Dasar |
| Dosen Pengampu | Faruq Akhimullah Akmal, ST., Msc. |
| Kelompok | Kelompok 5 - Teknologi Informasi, Fakultas Vokasi UB |
| Teknologi | TypeScript, Node.js, readline-sync |
| Repository | https://github.com/naufalakbaro/UAS-PEMDAS-KELOMPOK-5 |

## Daftar Fitur

| No | Fitur | Nama Fungsi | Penjelasan |
| :-: | :--- | :--- | :--- |
| 1 | Tambah Reservasi (Create) | `tambahReservasi()`, `buatIdUnik()` | Input data pemesan baru lengkap dengan validasi (nama tanpa angka, pilihan film 1-3, studio 1-3, hari 1-7, jumlah tiket minimal 1, dan status member y/t). Program otomatis membuat ID unik (`T1H-101`, `T1H-102`, dst.), menghitung total bayar beserta diskon, lalu menampilkan struk. |
| 2 | Lihat Daftar Reservasi (Read) | `lihatReservasi()` | Menampilkan seluruh data reservasi beserta total pesanan, jumlah transaksi member, dan total pendapatan. Tersedia juga opsi untuk melihat detail satu transaksi berdasarkan ID. |
| 3 | Ubah Data Reservasi (Update) | `ubahReservasi()`, `cariIndexById()`, `hitungPersenDiskon()`, `hitungTotalAkhir()` | Mengubah data pesanan berdasarkan ID. Pengguna bisa menekan tombol `Enter` jika tidak ingin mengubah kolom tertentu, lalu program otomatis menghitung ulang harga dan diskon terbaru. |
| 4 | Hapus Data Reservasi (Delete) | `hapusReservasi()`, `cariIndexById()` | Menghapus data transaksi berdasarkan ID setelah menampilkan detail data dan meminta konfirmasi yakin atau tidak (`y/n`). |
| 5 | Cari Reservasi (Search) | `cariReservasi()`, `filterDataReservasi()` | Mencari data berdasarkan kata kunci (nama pemesan, judul film, atau ID) tanpa membedakan huruf besar/kecil, serta dilengkapi filter jenis studio dan status member. |

## Ketentuan Harga & Diskon

| Komponen | Kategori | Tarif / Aturan |
| :--- | :--- | :--- |
| Harga Tiket Dasar | Senin - Kamis | Rp 25.000 / tiket |
| Harga Tiket Dasar | Jumat | Rp 30.000 / tiket |
| Harga Tiket Dasar | Sabtu - Minggu (Weekend) | Rp 35.000 / tiket |
| Tambahan Jenis Studio | Reguler / Premiere / IMAX | +Rp 0 / +Rp 15.000 / +Rp 25.000 per tiket |
| Biaya Admin | Semua Transaksi | Rp 2.500 per transaksi |
| Diskon Member | Beli 3 tiket atau lebih di hari Senin - Jumat | Diskon 25% dari subtotal |
| Diskon Member | Beli kurang dari 3 tiket atau hari Sabtu - Minggu | Diskon 5% dari subtotal |
| Diskon Non-Member | Beli 5 tiket atau lebih, atau hari Sabtu - Minggu | Diskon 2% dari subtotal |
| Diskon Non-Member | Beli kurang dari 5 tiket di hari Senin - Jumat | Tidak mendapat diskon (0%) |

## Cara Menjalankan Program

| Tahap | Perintah di Terminal | Keterangan |
| :-: | :--- | :--- |
| 1 | `git clone https://github.com/naufalakbaro/UAS-PEMDAS-KELOMPOK-5.git` | Unduh repository ke komputer lokal. |
| 2 | `cd UAS-PEMDAS-KELOMPOK-5` | Masuk ke folder proyek. |
| 3 | `npm install` | Install package yang dibutuhkan (`readline-sync`, `typescript`, `ts-node`). |
| 4 | `npx ts-node src/index.ts` | Menjalankan program utama di terminal. |

## Pembagian Tugas Kelompok 5

| No | Nama Lengkap | NIM | GitHub | Bagian Tugas | File / Fungsi yang Dikerjakan |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | Javier Naufal Akbaro | 263140707111098 | [@naufalakbaro](https://github.com/naufalakbaro) | Setup repository, struktur data (`interface Reservasi` & data awal), fungsi bantu ID & perhitungan diskon, menu utama, dan fitur Create. | `src/index.ts` (`tambahReservasi()`, `buatIdUnik()`, `hitungPersenDiskon()`, `hitungTotalAkhir()`) |
| 2 | Arvin Hizkia Wijaya | 263140707111083 | [@arvinhizkia244](https://github.com/arvinhizkia244) | Mengerjakan fitur Read (tampil semua data & detail per ID) serta fitur Search (pencarian kata kunci dan filter). | `lihatReservasi()`, `cariReservasi()`, `filterDataReservasi()` |
| 3 | Angel Loveta | 263140707111086 | [@vetaa10](https://github.com/vetaa10) | Mengerjakan fitur Update (ubah data & hitung ulang tarif) serta fitur Delete (hapus data dengan konfirmasi y/n). | `ubahReservasi()`, `hapusReservasi()`, `cariIndexById()` |

## Diagram Alur & Tampilan Program

| No | Keterangan | Gambar |
| :-: | :--- | :--- |
| 1 | Program Utama (6 Menu) & Buat ID Unik | ![Program Utama dan Buat ID](screenshots/program-utama-buat-id.png) |
| 2 | Tambah Reservasi (Create) & Lihat Reservasi (Read) | ![Tambah dan Lihat Reservasi](screenshots/tambah-lihat-reservasi.png) |
| 3 | Ubah (Update), Hapus (Delete), & Cari Reservasi (Search) | ![Update Delete Cari](screenshots/update-delete-cari.png) |
