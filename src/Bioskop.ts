import * as readlineSync from 'readline-sync';

interface Reservasi {
    id: string;
    namaPemesan: string;
    judulFilm: string;
    namaStudio: string;
    namaHari: string;
    jumlahTiket: number;
    isMember: boolean;
    subTotal: number;
    diskonPersen: number;
    jumlahDiskon: number;
    totalBayar: number;
}

const NAMA_BIOSKOP: string = "T1H CINEMA";
const BIAYA_ADMINISTRASI: number = 2500;

const daftarReservasi: Reservasi[] = [
    {
        id: "T1H-101",
        namaPemesan: "Budi Santoso",
        judulFilm: "Avengers: Doomsday (Action)",
        namaStudio: "Studio Reguler",
        namaHari: "Sabtu",
        jumlahTiket: 2,
        isMember: false,
        subTotal: 72500,
        diskonPersen: 0.02,
        jumlahDiskon: 1450,
        totalBayar: 71050
    }
];

function buatIdUnik(): string {
    let nomor: number = 101 + daftarReservasi.length;
    let idBaru: string = "T1H-" + nomor;

    while (daftarReservasi.some((item) => item.id === idBaru)) {
        nomor++;
        idBaru = "T1H-" + nomor;
    }

    return idBaru;
}

function tambahReservasi(): void {
    let namaPemesan: string = "";
    let pilihanFilm: number = 0;
    let pilihanStudio: number = 0;
    let pilihanHari: number = 0;
    let jumlahTiket: number = 0;
    let inputMember: string = "";

    let judulFilm: string = "";
    let namaStudio: string = "";
    let tambahanStudio: number = 0;
    let hargaHari: number = 0;
    let namaHari: string = "";
    let subTotal: number = 0;
    let diskonPersen: number = 0;
    let jumlahDiskon: number = 0;
    let totalBayar: number = 0;

    console.log("\n==================================================");
    console.log("           TAMBAH RESERVASI TIKET BARU            ");
    console.log("==================================================");

    while (true) {
        namaPemesan = readlineSync.question("Masukkan Nama Anda                       : ").trim();
        let mengandungAngka: boolean = /\d/.test(namaPemesan);

        if (namaPemesan !== "" && !mengandungAngka) {
            break;
        }
        if (namaPemesan === "") {
            console.log("[INVALID] Nama pemesan tidak boleh kosong! Silakan isi kembali.\n");
        } else {
            console.log("[INVALID] Nama pemesan tidak boleh mengandung angka! Silakan isi kembali.\n");
        }
    }

    console.log("\nDaftar Film Tersedia:");
    console.log("  [1] Avengers: Doomsday (Action)");
    console.log("  [2] Laut Bercerita (Drama)");
    console.log("  [3] 3726 Mdpl (Romance)");
    while (true) {
        let inputFilm: string = readlineSync.question("Pilih Film (1-3)                         : ").trim();
        pilihanFilm = Number(inputFilm);
        if (inputFilm !== "" && !isNaN(pilihanFilm) && pilihanFilm >= 1 && pilihanFilm <= 3) {
            break;
        }
        console.log("[INVALID] Pilihan film tidak valid! Masukkan angka 1, 2, atau 3.\n");
    }

    console.log("\nPilihan Jenis Studio:");
    console.log("  [1] Studio Reguler (+Rp 0)");
    console.log("  [2] Studio Premiere (+Rp 15.000)");
    console.log("  [3] Studio IMAX (+Rp 25.000)");
    while (true) {
        let inputStudio: string = readlineSync.question("Pilih Studio (1-3)                       : ").trim();
        pilihanStudio = Number(inputStudio);
        if (inputStudio !== "" && !isNaN(pilihanStudio) && pilihanStudio >= 1 && pilihanStudio <= 3) {
            break;
        }
        console.log("[INVALID] Pilihan studio tidak valid! Masukkan angka 1, 2, atau 3.\n");
    }

    console.log("\nPilihan Hari Penayangan:");
    console.log("  [1] Senin (Rp 25.000)");
    console.log("  [2] Selasa (Rp 25.000)");
    console.log("  [3] Rabu (Rp 25.000)");
    console.log("  [4] Kamis (Rp 25.000)");
    console.log("  [5] Jumat (Rp 30.000)");
    console.log("  [6] Sabtu (Rp 35.000)");
    console.log("  [7] Minggu (Rp 35.000)");
    while (true) {
        let inputHari: string = readlineSync.question("Pilih Hari (1-7)                         : ").trim();
        pilihanHari = Number(inputHari);
        if (inputHari !== "" && !isNaN(pilihanHari) && pilihanHari >= 1 && pilihanHari <= 7) {
            break;
        }
        console.log("[INVALID] Pilihan hari tidak valid! Masukkan angka 1 sampai 7.\n");
    }

    while (true) {
        let inputTiket: string = readlineSync.question("\nJumlah Tiket yang Dibeli (Min. 1)        : ").trim();
        jumlahTiket = Number(inputTiket);
        if (inputTiket !== "" && !isNaN(jumlahTiket) && jumlahTiket >= 1) {
            break;
        }
        console.log("[INVALID] Jumlah tiket tidak valid atau negatif! Minimal harus 1 tiket.\n");
    }

    while (true) {
        inputMember = readlineSync.question("Apakah Anda Member? (y/t)                : ").toLowerCase().trim();
        if (inputMember === "y" || inputMember === "t") {
            break;
        }
        console.log("[INVALID] Input tidak sesuai! Ketik 'y' untuk Ya atau 't' untuk Tidak.\n");
    }

    let isMember: boolean = (inputMember === "y");

    switch (pilihanFilm) {
        case 1:
            judulFilm = "Avengers: Doomsday (Action)";
            break;
        case 2:
            judulFilm = "Laut Bercerita (Drama)";
            break;
        default:
            judulFilm = "3726 Mdpl (Romance)";
            break;
    }

    switch (pilihanStudio) {
        case 1:
            namaStudio = "Studio Reguler";
            tambahanStudio = 0;
            break;
        case 2:
            namaStudio = "Studio Premiere";
            tambahanStudio = 15000;
            break;
        default:
            namaStudio = "Studio IMAX";
            tambahanStudio = 25000;
            break;
    }

    switch (pilihanHari) {
        case 1:
            namaHari = "Senin";
            hargaHari = 25000;
            break;
        case 2:
            namaHari = "Selasa";
            hargaHari = 25000;
            break;
        case 3:
            namaHari = "Rabu";
            hargaHari = 25000;
            break;
        case 4:
            namaHari = "Kamis";
            hargaHari = 25000;
            break;
        case 5:
            namaHari = "Jumat";
            hargaHari = 30000;
            break;
        case 6:
            namaHari = "Sabtu";
            hargaHari = 35000;
            break;
        default:
            namaHari = "Minggu";
            hargaHari = 35000;
            break;
    }

    subTotal = (hargaHari + tambahanStudio) * jumlahTiket + BIAYA_ADMINISTRASI;

    let isWeekend: boolean = (pilihanHari === 6 || pilihanHari === 7);

    if (isMember === true) {
        if (jumlahTiket >= 3 && !isWeekend) {
            diskonPersen = 0.25;
        } else {
            diskonPersen = 0.05;
        }
    } else {
        if (jumlahTiket >= 5 || isWeekend) {
            diskonPersen = 0.02;
        } else {
            diskonPersen = 0.0;
        }
    }

    jumlahDiskon = subTotal * diskonPersen;
    totalBayar = subTotal - jumlahDiskon;

    let idUnik: string = buatIdUnik();
    let dataBaru: Reservasi = {
        id: idUnik,
        namaPemesan: namaPemesan,
        judulFilm: judulFilm,
        namaStudio: namaStudio,
        namaHari: namaHari,
        jumlahTiket: jumlahTiket,
        isMember: isMember,
        subTotal: subTotal,
        diskonPersen: diskonPersen,
        jumlahDiskon: jumlahDiskon,
        totalBayar: totalBayar
    };

    daftarReservasi.push(dataBaru);

    console.log("\n==================================================");
    console.log("              STRUK RESERVASI TIKET               ");
    console.log("==================================================");
    console.log("ID Reservasi       : " + dataBaru.id);
    console.log("Nama Pemesan       : " + dataBaru.namaPemesan);
    console.log("Status Member      : " + (dataBaru.isMember ? "Member VIP" : "Non-Member"));
    console.log("Judul Film         : " + dataBaru.judulFilm);
    console.log("Jenis Studio       : " + dataBaru.namaStudio);
    console.log("Hari Tayang        : " + dataBaru.namaHari);
    console.log("Jumlah Tiket       : " + dataBaru.jumlahTiket + " Tiket");
    console.log("--------------------------------------------------");
    console.log("Subtotal + Admin   : Rp " + dataBaru.subTotal.toLocaleString("id-ID"));
    console.log("Diskon (" + (dataBaru.diskonPersen * 100) + "%)       : -Rp " + dataBaru.jumlahDiskon.toLocaleString("id-ID"));
    console.log("==================================================");
    console.log("TOTAL PEMBAYARAN   : Rp " + dataBaru.totalBayar.toLocaleString("id-ID"));
    console.log("==================================================");
    console.log("[SUKSES] Data reservasi berhasil disimpan!\n");
}
// ==================================================================
// FUNGSI BANTU UNTUK UPDATE DAN DELETE
// ==================================================================

// Struktur hasil perhitungan harga, dipakai oleh fitur Update
interface HasilHitung {
    subTotal: number;
    diskonPersen: number;
    jumlahDiskon: number;
    totalBayar: number;
}

// Mengecek apakah hari termasuk akhir pekan (Sabtu atau Minggu)
function adalahAkhirPekan(namaHari: string): boolean {
    return namaHari === "Sabtu" || namaHari === "Minggu";
}

// Mencari posisi (index) reservasi di array berdasarkan id, mengembalikan -1 jika tidak ada
function cariIndexById(id: string): number {
    return daftarReservasi.findIndex((item) => item.id.toLowerCase() === id.toLowerCase());
}

// Mengubah nomor pilihan film menjadi judul film (kosong jika nomor tidak dikenal)
function ambilFilm(pilihan: number): string {
    let judul: string = "";

    switch (pilihan) {
        case 1:
            judul = "Avengers: Doomsday (Action)";
            break;
        case 2:
            judul = "Laut Bercerita (Drama)";
            break;
        case 3:
            judul = "3726 Mdpl (Romance)";
            break;
        default:
            judul = "";
            break;
    }

    return judul;
}

// Mengubah nomor pilihan studio menjadi nama studio dan biaya tambahannya
function ambilStudio(pilihan: number): { nama: string; tambahan: number } {
    let nama: string = "";
    let tambahan: number = 0;

    switch (pilihan) {
        case 1:
            nama = "Studio Reguler";
            tambahan = 0;
            break;
        case 2:
            nama = "Studio Premiere";
            tambahan = 15000;
            break;
        case 3:
            nama = "Studio IMAX";
            tambahan = 25000;
            break;
        default:
            nama = "";
            tambahan = 0;
            break;
    }

    return { nama: nama, tambahan: tambahan };
}

// Mengubah nomor pilihan hari menjadi nama hari dan harga tiket dasarnya
function ambilHari(pilihan: number): { nama: string; harga: number } {
    let nama: string = "";
    let harga: number = 0;

    switch (pilihan) {
        case 1:
            nama = "Senin";
            harga = 25000;
            break;
        case 2:
            nama = "Selasa";
            harga = 25000;
            break;
        case 3:
            nama = "Rabu";
            harga = 25000;
            break;
        case 4:
            nama = "Kamis";
            harga = 25000;
            break;
        case 5:
            nama = "Jumat";
            harga = 30000;
            break;
        case 6:
            nama = "Sabtu";
            harga = 35000;
            break;
        case 7:
            nama = "Minggu";
            harga = 35000;
            break;
        default:
            nama = "";
            harga = 0;
            break;
    }

    return { nama: nama, harga: harga };
}

// Mencari biaya tambahan studio dari nama studio yang tersimpan di data
function cariTambahanStudio(namaStudio: string): number {
    // Telusuri semua pilihan studio (1 sampai 3) sampai namanya cocok
    for (let i = 1; i <= 3; i++) {
        const studio = ambilStudio(i);
        if (studio.nama === namaStudio) {
            return studio.tambahan;
        }
    }
    return 0;
}

// Mencari harga tiket dasar dari nama hari yang tersimpan di data
function cariHargaHari(namaHari: string): number {
    // Telusuri semua pilihan hari (1 sampai 7) sampai namanya cocok
    for (let i = 1; i <= 7; i++) {
        const hari = ambilHari(i);
        if (hari.nama === namaHari) {
            return hari.harga;
        }
    }
    return 0;
}

// Menghitung subtotal, diskon, dan total bayar (aturan sama persis dengan fitur Tambah)
function hitungHarga(hargaHari: number, tambahanStudio: number, jumlahTiket: number, isMember: boolean, isWeekend: boolean): HasilHitung {
    // Subtotal = (harga hari + tambahan studio) x jumlah tiket + biaya admin
    let subTotal: number = hargaHari + tambahanStudio;
    subTotal *= jumlahTiket;
    subTotal += BIAYA_ADMINISTRASI;

    let diskonPersen: number = 0;

    if (isMember) {
        // Member: diskon 25% hanya jika beli >= 3 tiket dan bukan akhir pekan, selain itu 5%
        if (jumlahTiket >= 3) {
            if (!isWeekend) {
                diskonPersen = 0.25;
            } else {
                diskonPersen = 0.05;
            }
        } else {
            diskonPersen = 0.05;
        }
    } else {
        // Non-member: diskon 2% jika beli >= 5 tiket atau akhir pekan, selain itu 0%
        if (jumlahTiket >= 5 || isWeekend) {
            diskonPersen = 0.02;
        } else {
            diskonPersen = 0.0;
        }
    }

    const jumlahDiskon: number = subTotal * diskonPersen;
    let totalBayar: number = subTotal;
    totalBayar -= jumlahDiskon;

    return {
        subTotal: subTotal,
        diskonPersen: diskonPersen,
        jumlahDiskon: jumlahDiskon,
        totalBayar: totalBayar
    };
}

// Meminta angka bulat dalam rentang min-max; jika bolehKosong true, Enter mengembalikan -1 (artinya dilewati)
function inputAngkaRentang(label: string, min: number, max: number, bolehKosong: boolean): number {
    while (true) {
        const masukan: string = readlineSync.question(label).trim();

        // Enter kosong dianggap "lewati" jika diizinkan
        if (masukan === "" && bolehKosong) {
            return -1;
        }

        const angka: number = Number(masukan);
        if (masukan !== "" && Number.isInteger(angka) && angka >= min && angka <= max) {
            return angka;
        }

        console.log("[INVALID] Masukkan angka bulat " + min + " sampai " + max + (bolehKosong ? " (atau Enter untuk melewati)" : "") + ".\n");
    }
}

// Meminta konfirmasi Y/N, mengembalikan true jika Y dan false jika N
function konfirmasiYN(pertanyaan: string): boolean {
    while (true) {
        const jawab: string = readlineSync.question(pertanyaan + " (Y/N) : ").toLowerCase().trim();

        if (jawab === "y") {
            return true;
        }
        if (jawab === "n") {
            return false;
        }

        console.log("[INVALID] Ketik 'Y' untuk Ya atau 'N' untuk Tidak.\n");
    }
}

// Menampilkan daftar pilihan film
function cetakOpsiFilm(): void {
    console.log("\nDaftar Film Tersedia:");
    console.log("  [1] Avengers: Doomsday (Action)");
    console.log("  [2] Laut Bercerita (Drama)");
    console.log("  [3] 3726 Mdpl (Romance)");
}

// Menampilkan daftar pilihan studio
function cetakOpsiStudio(): void {
    console.log("\nPilihan Jenis Studio:");
    console.log("  [1] Studio Reguler (+Rp 0)");
    console.log("  [2] Studio Premiere (+Rp 15.000)");
    console.log("  [3] Studio IMAX (+Rp 25.000)");
}

// Menampilkan daftar pilihan hari
function cetakOpsiHari(): void {
    console.log("\nPilihan Hari Penayangan:");
    console.log("  [1] Senin (Rp 25.000)");
    console.log("  [2] Selasa (Rp 25.000)");
    console.log("  [3] Rabu (Rp 25.000)");
    console.log("  [4] Kamis (Rp 25.000)");
    console.log("  [5] Jumat (Rp 30.000)");
    console.log("  [6] Sabtu (Rp 35.000)");
    console.log("  [7] Minggu (Rp 35.000)");
}


// ==================================================================
// UPDATE (ubah data berdasarkan ID)
// ==================================================================

function ubahReservasi(): void {
    console.log("\n==================================================");
    console.log("              UBAH DATA RESERVASI                 ");
    console.log("==================================================");

    // Tidak ada data yang bisa diubah jika array kosong
    if (daftarReservasi.length === 0) {
        console.log("[INFO] Data reservasi masih kosong, tidak ada yang bisa diubah.");
        return;
    }

    tampilkanTabel(daftarReservasi);
    const idCari: string = readlineSync.question("Masukkan ID Reservasi yang akan diubah : ").trim();
    const index: number = cariIndexById(idCari);

    // Hentikan proses jika ID tidak ditemukan
    if (index === -1) {
        console.log("[GAGAL] Reservasi dengan ID '" + idCari + "' tidak ditemukan!");
        return;
    }

    const data: Reservasi = daftarReservasi[index];
    tampilkanDetail(data);
    console.log("\nTekan Enter pada kolom yang TIDAK ingin diubah.\n");

    // Nama pemesan: Enter = tetap, selain itu tidak boleh mengandung angka
    let namaBaru: string = data.namaPemesan;
    while (true) {
        const masukan: string = readlineSync.question("Nama Pemesan [" + data.namaPemesan + "] : ").trim();
        if (masukan === "") {
            break;
        }
        if (/\d/.test(masukan)) {
            console.log("[INVALID] Nama pemesan tidak boleh mengandung angka!\n");
        } else {
            namaBaru = masukan;
            break;
        }
    }

    // Film: Enter = tetap
    cetakOpsiFilm();
    const pilihanFilm: number = inputAngkaRentang("Film baru [" + data.judulFilm + "] (1-3) : ", 1, 3, true);
    const judulBaru: string = (pilihanFilm === -1) ? data.judulFilm : ambilFilm(pilihanFilm);

    // Studio: Enter = tetap (biaya tambahan dicari dari nama studio lama)
    cetakOpsiStudio();
    const pilihanStudio: number = inputAngkaRentang("Studio baru [" + data.namaStudio + "] (1-3) : ", 1, 3, true);
    let studioBaru: string = data.namaStudio;
    let tambahanStudio: number = cariTambahanStudio(data.namaStudio);
    if (pilihanStudio !== -1) {
        const studio = ambilStudio(pilihanStudio);
        studioBaru = studio.nama;
        tambahanStudio = studio.tambahan;
    }

    // Hari: Enter = tetap (harga dicari dari nama hari lama)
    cetakOpsiHari();
    const pilihanHari: number = inputAngkaRentang("Hari baru [" + data.namaHari + "] (1-7) : ", 1, 7, true);
    let hariBaru: string = data.namaHari;
    let hargaHari: number = cariHargaHari(data.namaHari);
    if (pilihanHari !== -1) {
        const hari = ambilHari(pilihanHari);
        hariBaru = hari.nama;
        hargaHari = hari.harga;
    }

    // Jumlah tiket: Enter = tetap, minimal 1 dan harus bilangan bulat
    const tiketInput: number = inputAngkaRentang("\nJumlah Tiket baru [" + data.jumlahTiket + "] (1-999) : ", 1, 999, true);
    const tiketBaru: number = (tiketInput === -1) ? data.jumlahTiket : tiketInput;

    // Status member: Enter = tetap
    let memberBaru: boolean = data.isMember;
    while (true) {
        const masukan: string = readlineSync.question("Member? [" + (data.isMember ? "y" : "t") + "] (y/t) : ").toLowerCase().trim();
        if (masukan === "") {
            break;
        }
        if (masukan === "y" || masukan === "t") {
            memberBaru = (masukan === "y");
            break;
        }
        console.log("[INVALID] Ketik 'y' untuk Ya atau 't' untuk Tidak.\n");
    }

    // Hitung ulang harga dengan data terbaru, lalu simpan ke array
    const hasil: HasilHitung = hitungHarga(hargaHari, tambahanStudio, tiketBaru, memberBaru, adalahAkhirPekan(hariBaru));

    data.namaPemesan = namaBaru;
    data.judulFilm = judulBaru;
    data.namaStudio = studioBaru;
    data.namaHari = hariBaru;
    data.jumlahTiket = tiketBaru;
    data.isMember = memberBaru;
    data.subTotal = hasil.subTotal;
    data.diskonPersen = hasil.diskonPersen;
    data.jumlahDiskon = hasil.jumlahDiskon;
    data.totalBayar = hasil.totalBayar;

    tampilkanDetail(data);
    console.log("[SUKSES] Data reservasi berhasil diubah!\n");
}

// ==================================================================
// BAGIAN 3: DELETE (hapus data berdasarkan ID dengan konfirmasi)
// ==================================================================

function hapusReservasi(): void {
    console.log("\n==================================================");
    console.log("             HAPUS DATA RESERVASI                 ");
    console.log("==================================================");

    // Tidak ada data yang bisa dihapus jika array kosong
    if (daftarReservasi.length === 0) {
        console.log("[INFO] Data reservasi masih kosong, tidak ada yang bisa dihapus.");
        return;
    }

    tampilkanTabel(daftarReservasi);
    const idCari: string = readlineSync.question("Masukkan ID Reservasi yang akan dihapus : ").trim();
    const index: number = cariIndexById(idCari);

    // Hentikan proses jika ID tidak ditemukan
    if (index === -1) {
        console.log("[GAGAL] Reservasi dengan ID '" + idCari + "' tidak ditemukan!");
        return;
    }

    tampilkanDetail(daftarReservasi[index]);

    // Hapus dari array dengan splice hanya jika pengguna mengonfirmasi Y
    if (konfirmasiYN("\nYakin ingin menghapus reservasi ini?")) {
        daftarReservasi.splice(index, 1);
        console.log("[SUKSES] Data reservasi berhasil dihapus!\n");
    } else {
        console.log("[BATAL] Penghapusan dibatalkan, data tetap tersimpan.\n");
    }
}
// ==================================================================
// BLOK READ
// ==================================================================

// Mengubah angka menjadi teks rupiah, contoh: 71050 -> "Rp 71.050"
function formatRupiah(angka: number): string {
    return "Rp " + angka.toLocaleString("id-ID");
}

// Mencari satu reservasi berdasarkan ID (tidak sensitif huruf besar/kecil)
// Mengembalikan data jika ketemu, atau undefined jika tidak ada
function cariReservasiById(id: string): Reservasi | undefined {
    return daftarReservasi.find((item) => item.id.toLowerCase() === id.toLowerCase());
}

// Menghitung total pembayaran dari sekumpulan reservasi (menggunakan for biasa)
function hitungTotalPendapatan(data: Reservasi[]): number {
    let total: number = 0;
    for (let i: number = 0; i < data.length; i++) {
        // Tambahkan totalBayar tiap reservasi ke total
        total += data[i].totalBayar;
    }
    return total;
}

// Menghitung jumlah reservasi milik member (menggunakan forEach)
function hitungJumlahMember(data: Reservasi[]): number {
    let jumlah: number = 0;
    data.forEach((item) => {
        // Hitung hanya jika pemesan adalah member
        if (item.isMember) {
            jumlah += 1;
        }
    });
    return jumlah;
}

// Menampilkan sekumpulan reservasi dalam bentuk tabel rapi (menggunakan for...of)
function tampilkanTabel(data: Reservasi[]): void {
    // Cetak judul kolom dengan lebar tetap agar sejajar
    console.log(
        "ID".padEnd(10) + "Nama".padEnd(20) + "Film".padEnd(30) +
        "Studio".padEnd(17) + "Hari".padEnd(9) + "Tiket".padEnd(7) + "Total Bayar"
    );
    console.log("-".repeat(105));

    // Cetak satu baris untuk setiap reservasi
    for (const item of data) {
        console.log(
            item.id.padEnd(10) + item.namaPemesan.padEnd(20) + item.judulFilm.padEnd(30) +
            item.namaStudio.padEnd(17) + item.namaHari.padEnd(9) +
            String(item.jumlahTiket).padEnd(7) + formatRupiah(item.totalBayar)
        );
    }
    console.log("-".repeat(105));
}

// Menampilkan detail lengkap satu reservasi
function tampilkanDetail(data: Reservasi): void {
    console.log("\n--------------- DETAIL RESERVASI ---------------");
    console.log("ID Reservasi       : " + data.id);
    console.log("Nama Pemesan       : " + data.namaPemesan);
    console.log("Status Member      : " + (data.isMember ? "Member VIP" : "Non-Member"));
    console.log("Judul Film         : " + data.judulFilm);
    console.log("Jenis Studio       : " + data.namaStudio);
    console.log("Hari Tayang        : " + data.namaHari);
    console.log("Jumlah Tiket       : " + data.jumlahTiket + " Tiket");
    console.log("Subtotal + Admin   : " + formatRupiah(data.subTotal));
    console.log("Diskon (" + (data.diskonPersen * 100) + "%)       : -" + formatRupiah(data.jumlahDiskon));
    console.log("TOTAL PEMBAYARAN   : " + formatRupiah(data.totalBayar));
    console.log("------------------------------------------------");
}

// Fitur Read: menampilkan semua data atau detail satu data berdasarkan ID
function lihatReservasi(): void {
    console.log("\n==================================================");
    console.log("               DAFTAR RESERVASI TIKET             ");
    console.log("==================================================");

    // Kasus tepi: data masih kosong, tidak ada yang bisa ditampilkan
    if (daftarReservasi.length === 0) {
        console.log("[INFO] Belum ada data reservasi. Silakan tambah reservasi terlebih dahulu.");
        return;
    }

    console.log("  [1] Tampilkan Semua Reservasi");
    console.log("  [2] Lihat Detail Berdasarkan ID");
    console.log("  [3] Kembali");
    const pilihan: string = readlineSync.question("Pilih (1-3) : ").trim();

    switch (pilihan) {
        case "1": {
            // Tampilkan tabel semua data beserta ringkasannya
            console.log("");
            tampilkanTabel(daftarReservasi);
            const totalPendapatan: number = hitungTotalPendapatan(daftarReservasi);
            // Rata-rata pembayaran = total dibagi jumlah data (data dijamin tidak kosong)
            const rataRata: number = Math.round(totalPendapatan / daftarReservasi.length);
            console.log("Jumlah Reservasi   : " + daftarReservasi.length);
            console.log("Reservasi Member   : " + hitungJumlahMember(daftarReservasi));
            console.log("Total Pendapatan   : " + formatRupiah(totalPendapatan));
            console.log("Rata-rata / Order  : " + formatRupiah(rataRata));
            break;
        }
        case "2": {
            // Minta ID, ulangi sampai tidak kosong
            let idDicari: string = "";
            while (idDicari === "") {
                idDicari = readlineSync.question("Masukkan ID Reservasi (contoh T1H-101) : ").trim();
                if (idDicari === "") {
                    console.log("[INVALID] ID tidak boleh kosong!\n");
                }
            }

            const hasil: Reservasi | undefined = cariReservasiById(idDicari);
            if (hasil === undefined) {
                // Kasus tepi: ID tidak ada di array
                console.log("[INFO] Reservasi dengan ID '" + idDicari + "' tidak ditemukan.");
            } else {
                tampilkanDetail(hasil);
            }
            break;
        }
        case "3":
            // Kembali ke menu utama tanpa melakukan apa-apa
            break;
        default:
            console.log("[INVALID] Pilihan tidak valid!");
            break;
    }
}

// ==================================================================
// BLOK SEARCH
// ==================================================================

// Daftar nama studio, dipakai untuk filter pada fitur Search
const DAFTAR_STUDIO: string[] = ["Studio Reguler", "Studio Premiere", "Studio IMAX"];

// Mengembalikan data yang cocok dengan kata kunci (nama atau film)
// dan lolos filter studio / member. Parameter filter kosong = tidak difilter.
function filterReservasi(kataKunci: string, studio: string, statusMember: string): Reservasi[] {
    const kunci: string = kataKunci.toLowerCase();

    return daftarReservasi.filter((item) => {
        // Cocokkan kata kunci ke nama pemesan ATAU judul film (case-insensitive)
        const cocokKunci: boolean =
            item.namaPemesan.toLowerCase().includes(kunci) ||
            item.judulFilm.toLowerCase().includes(kunci);

        // Filter studio: kosong berarti semua studio lolos
        const cocokStudio: boolean = studio === "" || item.namaStudio === studio;

        // Filter member: "y" hanya member, "t" hanya non-member, kosong semua lolos
        const cocokMember: boolean =
            statusMember === "" ||
            (statusMember === "y" && item.isMember) ||
            (statusMember === "t" && !item.isMember);

        return cocokKunci && cocokStudio && cocokMember;
    });
}

// Fitur Search: kata kunci + filter studio + filter member
function cariReservasi(): void {
    console.log("\n==================================================");
    console.log("                 CARI RESERVASI                   ");
    console.log("==================================================");

    // Kasus tepi: tidak ada data yang bisa dicari
    if (daftarReservasi.length === 0) {
        console.log("[INFO] Belum ada data reservasi untuk dicari.");
        return;
    }

    // Input kata kunci, wajib diisi
    let kataKunci: string = "";
    while (kataKunci === "") {
        kataKunci = readlineSync.question("Kata kunci (nama pemesan / judul film) : ").trim();
        if (kataKunci === "") {
            console.log("[INVALID] Kata kunci tidak boleh kosong!\n");
        }
    }

    // Input filter studio (opsional): Enter untuk melewati
    console.log("\nFilter Studio (Enter = semua studio):");
    for (let i: number = 0; i < DAFTAR_STUDIO.length; i++) {
        console.log("  [" + (i + 1) + "] " + DAFTAR_STUDIO[i]);
    }
    let studioDipilih: string = "";
    while (true) {
        const inputStudio: string = readlineSync.question("Pilih Studio (1-3 / Enter)  : ").trim();
        if (inputStudio === "") {
            break;
        }
        const nomor: number = Number(inputStudio);
        if (Number.isInteger(nomor) && nomor >= 1 && nomor <= DAFTAR_STUDIO.length) {
            studioDipilih = DAFTAR_STUDIO[nomor - 1];
            break;
        }
        console.log("[INVALID] Masukkan angka 1-3 atau tekan Enter.\n");
    }

    // Input filter status member (opsional)
    let statusMember: string = "";
    while (true) {
        statusMember = readlineSync.question("Filter Member (y/t / Enter)  : ").toLowerCase().trim();
        if (statusMember === "" || statusMember === "y" || statusMember === "t") {
            break;
        }
        console.log("[INVALID] Ketik 'y', 't', atau tekan Enter.\n");
    }

    // Jalankan pencarian
    const hasil: Reservasi[] = filterReservasi(kataKunci, studioDipilih, statusMember);

    if (hasil.length === 0) {
        console.log("\n[INFO] Tidak ada reservasi yang cocok dengan pencarian Anda.");
    } else {
        console.log("\nDitemukan " + hasil.length + " reservasi:\n");
        tampilkanTabel(hasil);
    }
}
let berjalan: boolean = true;          // saklar: selama true, menu terus muncul

function lihatReservasi(): void {
    console.log("\n==================================================");
    console.log("           DAFTAR RESERVASI TIKET BIOSKOP          ");
    console.log("==================================================");

    if (daftarReservasi.length === 0) {
        console.log("Belum ada data reservasi.");
    } else {
        daftarReservasi.forEach((item: Reservasi) => {
            console.log(item.id + " | " + item.namaPemesan + " | " + item.judulFilm);
            console.log("Studio: " + item.namaStudio + " | Hari: " + item.namaHari + " | Tiket: " + item.jumlahTiket);
            console.log("Status: " + (item.isMember ? "Member VIP" : "Non-Member") + " | Total: Rp " + item.totalBayar.toLocaleString("id-ID"));
            console.log("--------------------------------------------------");
        });
    }
}

function hapusReservasi(): void {
    console.log("\n==================================================");
    console.log("               HAPUS DATA RESERVASI                ");
    console.log("==================================================");

    let id: string = readlineSync.question("Masukkan ID Reservasi: ").trim();
    let index: number = daftarReservasi.findIndex((item) => item.id === id);

    if (index === -1) {
        console.log("[INVALID] ID reservasi tidak ditemukan.");
        return;
    }

    daftarReservasi.splice(index, 1);
    console.log("[SUKSES] Data reservasi berhasil dihapus!");
}

while (berjalan) {
    console.clear();
    console.log("==================================================");
    console.log("        SELAMAT DATANG DI " + NAMA_BIOSKOP + "         ");
    console.log("==================================================");
    console.log("  [1] Tambah Reservasi");
    console.log("  [2] Lihat Daftar Reservasi");
    console.log("  [3] Ubah Data Reservasi");
    console.log("  [4] Hapus Data Reservasi");
    console.log("  [5] Cari Reservasi");
    console.log("  [6] Keluar");
    console.log("--------------------------------------------------");

    let pilihanMenu: string = readlineSync.question("Pilih Menu (1-6) : ").trim();

    switch (pilihanMenu) {
        case "1":
            tambahReservasi();
            break;
        case "2":
            lihatReservasi();
            break;
        case "3":
            ubahReservasi();
            break;
        case "4":
            hapusReservasi();
            break;
        case "5":
            cariReservasi();
            break;
        case "6":
            berjalan = false;
            break;
        default:
            console.log("[INVALID] Pilihan menu tidak valid!");
            break;
    }

    if (berjalan) {
        readlineSync.question("\nTekan Enter untuk kembali ke menu...");
    }
}