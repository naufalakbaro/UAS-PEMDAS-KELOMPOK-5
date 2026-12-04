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

function lihatDaftarReservasi(): void {
    console.log("\n==================================================");
    console.log("           DAFTAR RESERVASI - " + NAMA_BIOSKOP + "          ");
    console.log("==================================================");

    if (daftarReservasi.length === 0) {
        console.log("Belum ada data reservasi yang tersimpan.\n");
        return;
    }

    for (let i: number = 0; i < daftarReservasi.length; i++) {
        let item = daftarReservasi[i];
        if (item) {
            console.log((i + 1) + ". [" + item.id + "] " + item.namaPemesan + " - " + item.judulFilm + " (" + item.jumlahTiket + " Tiket)");
        }
    }

    console.log("--------------------------------------------------");
    let cariId: string = readlineSync.question("Masukkan ID Tiket untuk lihat detail (Contoh: T1H-101) / Enter untuk kembali : ").toUpperCase().trim();

    if (cariId === "") {
        console.log("");
        return;
    }

    let detailData = daftarReservasi.find((item) => item.id === cariId);

    if (detailData) {
        console.log("\n==================================================");
        console.log("             DETAIL DATA RESERVASI                ");
        console.log("==================================================");
        console.log("ID Reservasi       : " + detailData.id);
        console.log("Nama Pemesan       : " + detailData.namaPemesan);
        console.log("Status Member      : " + (detailData.isMember ? "Member VIP" : "Non-Member"));
        console.log("Judul Film         : " + detailData.judulFilm);
        console.log("Jenis Studio       : " + detailData.namaStudio);
        console.log("Hari Tayang        : " + detailData.namaHari);
        console.log("Jumlah Tiket       : " + detailData.jumlahTiket + " Tiket");
        console.log("--------------------------------------------------");
        console.log("Subtotal + Admin   : Rp " + detailData.subTotal.toLocaleString("id-ID"));
        console.log("Diskon (" + (detailData.diskonPersen * 100) + "%)       : -Rp " + detailData.jumlahDiskon.toLocaleString("id-ID"));
        console.log("==================================================");
        console.log("TOTAL PEMBAYARAN   : Rp " + detailData.totalBayar.toLocaleString("id-ID"));
        console.log("==================================================\n");
    } else {
        console.log("\n[INVALID] Data dengan ID '" + cariId + "' tidak ditemukan!\n");
    }
}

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
            tambahReservasi();
            readlineSync.question("Tekan Enter untuk kembali ke menu utama...", { hideEchoBack: true, mask: "" });
            break;
        case "2":
            lihatDaftarReservasi();
            readlineSync.question("Tekan Enter untuk kembali ke menu utama...", { hideEchoBack: true, mask: "" });
            break;
        case "3":
        case "4":
            console.log("\nakan hadir di progress selanjutnya");
            readlineSync.question("\nTekan Enter untuk kembali ke menu utama...", { hideEchoBack: true, mask: "" });
            break;
        case "5":
            berjalan = false;
            console.log("\nTerima kasih telah menggunakan layanan " + NAMA_BIOSKOP + "!");
            break;
        default:
            console.log("\n[INVALID] Pilihan tidak sesuai! Masukkan angka 1 sampai 5.");
            readlineSync.question("\nTekan Enter untuk mengulang...", { hideEchoBack: true, mask: "" });
            break;
    }
}