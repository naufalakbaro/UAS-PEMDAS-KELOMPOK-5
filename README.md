# 🎬 T1H CINEMA — Aplikasi Console Reservasi Tiket Bioskop

Aplikasi console interaktif berbasis **TypeScript** untuk mengelola transaksi pemesanan tiket bioskop secara terpusat di terminal. Proyek ini disusun sebagai Tugas Akhir (UAS) Mata Kuliah **Pemrograman Dasar**, Fakultas Vokasi, Jurusan Teknologi Informasi, Universitas Brawijaya (2026).

---

## 📌 Informasi Proyek

| Keterangan | Detail |
| :--- | :--- |
| **Nama Aplikasi** | T1H CINEMA — Sistem Reservasi Tiket Bioskop |
| **Mata Kuliah** | Pemrograman Dasar |
| **Dosen Pengampu** | Faruq Akhimullah Akmal, ST., Msc. |
| **Institusi** | Jurusan Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya |
| **Bahasa & Runtime** | TypeScript, Node.js, `readline-sync` |
| **Repository GitHub** | [https://github.com/naufalakbaro/UAS-PEMDAS-KELOMPOK-5](https://github.com/naufalakbaro/UAS-PEMDAS-KELOMPOK-5) |

---

## 🚀 Daftar Fitur Utama

| No | Fitur | Fungsi Terkait | Deskripsi Fungsional |
| :-: | :--- | :--- | :--- |
| 1 | **Tambah Reservasi (`Create`)** | `tambahReservasi()`, `buatIdUnik()` | Mencatat pesanan baru dengan validasi setiap input (nama tanpa angka, film 1–3, studio 1–3, hari 1–7, tiket $\ge 1$, member `y/t`), menghasilkan ID unik otomatis (`T1H-101`, `T1H-102`, dst.), menghitung subtotal + biaya admin, menerapkan diskon dinamis, dan mencetak struk transaksi. |
| 2 | **Lihat Daftar Reservasi (`Read`)** | `lihatReservasi()` | Menyediakan sub-menu untuk menampilkan seluruh daftar transaksi beserta rekapitulasi total pesanan, jumlah transaksi member, dan total pendapatan, serta fitur melihat struk detail satu pesanan berdasarkan ID. |
| 3 | **Ubah Data Reservasi (`Update`)** | `ubahReservasi()`, `cariIndexById()`, `hitungPersenDiskon()`, `hitungTotalAkhir()` | Memperbarui data pesanan berdasarkan ID transaksi (tekan `Enter` untuk melewati kolom yang tidak ingin diubah) dan menghitung ulang tarif studio, harga hari tayang, diskon, serta total pembayaran secara otomatis. |
| 4 | **Hapus Data Reservasi (`Delete`)** | `hapusReservasi()`, `cariIndexById()` | Menghapus transaksi berdasarkan ID setelah menampilkan rincian data dan meminta konfirmasi keamanan (`y/n`) menggunakan perulangan `do-while`. |
| 5 | **Cari Reservasi (`Search`)** | `cariReservasi()`, `filterDataReservasi()` | Menelusuri data reservasi berdasarkan kata kunci (Nama Pemesan, Judul Film, atau ID) yang tidak sensitif huruf besar/kecil, dilengkapi filter tambahan berdasarkan **Jenis Studio** dan **Status Member**. |

---

## 🎟️ Aturan Tarif & Perhitungan Diskon

| Komponen | Kategori | Ketentuan / Tarif |
| :--- | :--- | :--- |
| **Harga Tiket Dasar** | Senin – Kamis | Rp 25.000 / tiket |
| **Harga Tiket Dasar** | Jumat | Rp 30.000 / tiket |
| **Harga Tiket Dasar** | Sabtu – Minggu (*Weekend*) | Rp 35.000 / tiket |
| **Biaya Tambahan Studio** | Studio Reguler / Premiere / IMAX | +Rp 0 / +Rp 15.000 / +Rp 25.000 per tiket |
| **Biaya Administrasi** | Semua Transaksi | Rp 2.500 per transaksi |
| **Diskon Member VIP** | Pembelian $\ge 3$ tiket pada *Weekday* (Senin–Jumat) | **25%** dari subtotal |
| **Diskon Member VIP** | Pembelian $< 3$ tiket atau transaksi pada *Weekend* | **5%** dari subtotal |
| **Diskon Non-Member** | Pembelian $\ge 5$ tiket atau transaksi pada *Weekend* | **2%** dari subtotal |
| **Diskon Non-Member** | Pembelian $< 5$ tiket pada *Weekday* | **0%** (Tanpa diskon) |

---

## ⚙️ Cara Instalasi dan Menjalankan Program

| Langkah | Perintah Terminal | Keterangan |
| :-: | :--- | :--- |
| **1. Clone Repository** | `git clone https://github.com/naufalakbaro/UAS-PEMDAS-KELOMPOK-5.git` | Mengunduh source code proyek dari GitHub ke komputer lokal. |
| **2. Masuk ke Folder** | `cd UAS-PEMDAS-KELOMPOK-5` | Berpindah ke direktori utama proyek. |
| **3. Install Dependensi** | `npm install` | Memasang library `readline-sync`, `@types/readline-sync`, `typescript`, dan `ts-node`. |
| **4. Jalankan Program** | `npx ts-node src/index.ts` | Menjalankan aplikasi console interaktif `T1H CINEMA` di terminal. |

---

## 👥 Kontribusi Anggota Kelompok 5

| No | Nama Lengkap | NIM | Akun GitHub | Tugas & Tanggung Jawab | Deliverable Utama |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Javier Naufal Akbaro** | 263140707111098 | [@naufalakbaro](https://github.com/naufalakbaro) | Setup repository GitHub, konfigurasi TypeScript, struktur data (`interface Reservasi` & data awal), fungsi bantu (`buatIdUnik`, `hitungPersenDiskon`, `hitungTotalAkhir`), loop menu utama, dan fitur **Create**. | `src/index.ts` (struktur dasar & `tambahReservasi()`) |
| 2 | **Arvin Hizkia Wijaya** | 263140707111083 | [@arvinhizkia244](https://github.com/arvinhizkia244) | Implementasi fitur **Read** (tampilan seluruh daftar transaksi, rekapitulasi pendapatan, dan detail per ID) serta fitur **Search** (pencarian kata kunci & multi-filter). | `lihatReservasi()`, `cariReservasi()`, `filterDataReservasi()` |
| 3 | **Angel Loveta** | 263140707111086 | [@vetaa10](https://github.com/vetaa10) | Implementasi fitur **Update** (pembaruan atribut fleksibel dengan fitur *skip* & hitung ulang biaya) serta fitur **Delete** (penghapusan data dengan konfirmasi `y/n`). | `ubahReservasi()`, `hapusReservasi()`, `cariIndexById()` |

---

## 📸 Screenshot Hasil Aplikasi

| Fitur | Tampilan Program |
| :--- | :--- |
| **Menu Utama (6 Opsi)** | ![Menu Utama](screenshots/menu-utama.png) |
| **Tambah Reservasi & Struk** | ![Tambah Reservasi](screenshots/create-reservasi.png) |
| **Lihat Daftar & Detail ID** | ![Lihat Reservasi](screenshots/read-reservasi.png) |
| **Ubah, Hapus, & Cari Data** | ![Update Delete Search](screenshots/update-delete-search.png) |
