import * as readlineSync from 'readline-sync';

const NAMA_BIOSKOP: string = "T1H CINEMA";
const BIAYA_ADMINISTRASI: number = 2500;

let berjalan: boolean = true;

while (berjalan) {
    console.clear();
    console.log("==================================================");
    console.log("        SELAMAT DATANG DI " + NAMA_BIOSKOP + "         ");
    console.log("==================================================");
    console.log("  [1] Tambah Reservasi");
    console.log("  [2] Lihat Daftar Reservasi");
    console.log("  [3] Ubah Data Reservasi");
    console.log("  [4] Hapus Data Reservasi");
    console.log("  [5] Keluar");
    console.log("--------------------------------------------------");

    let pilihanMenu: string = readlineSync.question("Pilih Menu (1-5) : ").trim();

    switch (pilihanMenu) {
        case "1":
        case "2":
        case "3":
        case "4":
            console.log("\nakan hadir di progress selanjutnya");
            readlineSync.question("\nTekan Enter untuk kembali ke menu utama...");
            break;
        case "5":
            berjalan = false;
            console.log("\nTerima kasih telah menggunakan layanan " + NAMA_BIOSKOP + "!");
            break;
        default:
            console.log("\n[INVALID] Pilihan tidak sesuai! Masukkan angka 1 sampai 5.");
            readlineSync.question("\nTekan Enter untuk mengulang...");
            break;
    }
}