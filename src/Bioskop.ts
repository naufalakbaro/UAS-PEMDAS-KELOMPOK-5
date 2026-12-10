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
        namaPemesan: "Andalan",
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

function cariIndexById(idDicari: string): number {
    let indexKetemu: number = daftarReservasi.findIndex(
        (item) => item.id.toLowerCase() === idDicari.toLowerCase()
    );
    return indexKetemu;
}

function hitungPersenDiskon(isMember: boolean, jumlahTiket: number, namaHari: string): number {
    let diskon: number = 0;
    let isWeekend: boolean = (namaHari === "Sabtu" || namaHari === "Minggu");

    if (isMember === true) {
        if (jumlahTiket >= 3) {
            if (!isWeekend) {
                diskon = 0.25;
            } else {
                diskon = 0.05;
            }
        } else {
            diskon = 0.05;
        }
    } else {
        if (jumlahTiket >= 5 || isWeekend) {
            diskon = 0.02;
        } else {
            diskon = 0.0;
        }
    }

    return diskon;
}

function hitungTotalAkhir(subTotal: number, diskonPersen: number): number {
    let potongan: number = subTotal * diskonPersen;
    let totalAkhir: number = subTotal;
    totalAkhir -= potongan;
    return totalAkhir;
}

function filterDataReservasi(kataKunci: string, filterStudio: string, filterMember: string): Reservasi[] {
    let kunci: string = kataKunci.toLowerCase();

    let hasilFilter: Reservasi[] = daftarReservasi.filter((item) => {
        let cocokKata: boolean =
            item.namaPemesan.toLowerCase().includes(kunci) ||
            item.judulFilm.toLowerCase().includes(kunci) ||
            item.id.toLowerCase().includes(kunci);

        let cocokStudio: boolean = true;
        if (filterStudio !== "") {
            cocokStudio = (item.namaStudio === filterStudio);
        }

        let cocokStatus: boolean = true;
        if (filterMember === "1") {
            cocokStatus = (item.isMember === true);
        } else if (filterMember === "2") {
            cocokStatus = (item.isMember === false);
        }

        return cocokKata && cocokStudio && cocokStatus;
    });

    return hasilFilter;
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

function lihatReservasi(): void {
    console.log("\n==================================================");
    console.log("           DAFTAR RESERVASI - " + NAMA_BIOSKOP + "          ");
    console.log("==================================================");

    if (daftarReservasi.length === 0) {
        console.log("[INFO] Belum ada data reservasi yang tersimpan.\n");
        return;
    }

    console.log("  [1] Tampilkan Seluruh Daftar Reservasi");
    console.log("  [2] Lihat Detail Satu Reservasi (Berdasarkan ID)");
    console.log("  [3] Kembali ke Menu Utama");
    console.log("--------------------------------------------------");

    let pilihanSubMenu: string = readlineSync.question("Pilih Opsi (1-3) : ").trim();

    switch (pilihanSubMenu) {
        case "1": {
            let totalPendapatan: number = 0;
            let jumlahMember: number = 0;

            console.log("\n==================================================");
            console.log("            SELURUH DATA RESERVASI                ");
            console.log("==================================================");

            for (let i: number = 0; i < daftarReservasi.length; i++) {
                let item = daftarReservasi[i];
                if (item) {
                    console.log((i + 1) + ". ID Reservasi  : " + item.id);
                    console.log("   Nama Pemesan  : " + item.namaPemesan + " (" + (item.isMember ? "Member VIP" : "Non-Member") + ")");
                    console.log("   Judul Film    : " + item.judulFilm);
                    console.log("   Studio & Hari : " + item.namaStudio + " | " + item.namaHari + " (" + item.jumlahTiket + " Tiket)");
                    console.log("   Total Bayar   : Rp " + item.totalBayar.toLocaleString("id-ID"));
                    console.log("--------------------------------------------------");

                    totalPendapatan += item.totalBayar;
                }
            }

            daftarReservasi.forEach((item: Reservasi) => {
                if (item.isMember === true) {
                    jumlahMember += 1;
                }
            });

            console.log("Total Transaksi    : " + daftarReservasi.length + " Pesanan");
            console.log("Transaksi Member   : " + jumlahMember + " Pesanan");
            console.log("Total Pendapatan   : Rp " + totalPendapatan.toLocaleString("id-ID"));
            console.log("==================================================\n");
            break;
        }
        case "2": {
            let cariId: string = "";

            while (true) {
                cariId = readlineSync.question("\nMasukkan ID Tiket (Contoh: T1H-101) : ").trim();
                if (cariId !== "") {
                    break;
                }
                console.log("[INVALID] ID reservasi tidak boleh kosong!\n");
            }

            let detailData = daftarReservasi.find(
                (item) => item.id.toLowerCase() === cariId.toLowerCase()
            );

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
            break;
        }
        case "3":
            console.log("");
            break;
        default:
            console.log("\n[INVALID] Pilihan tidak sesuai! Masukkan angka 1, 2, atau 3.\n");
            break;
    }
}

function ubahReservasi(): void {
    console.log("\n==================================================");
    console.log("              UBAH DATA RESERVASI                 ");
    console.log("==================================================");

    if (daftarReservasi.length === 0) {
        console.log("[INFO] Belum ada data reservasi yang dapat diubah.\n");
        return;
    }

    console.log("Daftar Reservasi Tersedia:");
    for (let i: number = 0; i < daftarReservasi.length; i++) {
        let item = daftarReservasi[i];
        if (item) {
            console.log("  " + (i + 1) + ". [" + item.id + "] " + item.namaPemesan + " - " + item.judulFilm);
        }
    }
    console.log("--------------------------------------------------");

    let idUbah: string = readlineSync.question("Masukkan ID Tiket yang akan diubah (Contoh: T1H-101) : ").trim();
    let indexData: number = cariIndexById(idUbah);

    if (indexData === -1) {
        console.log("\n[INVALID] Data dengan ID '" + idUbah + "' tidak ditemukan!\n");
        return;
    }

    let dataLama = daftarReservasi[indexData];
    if (!dataLama) {
        return;
    }

    console.log("\n==================================================");
    console.log("               DATA RESERVASI LAMA                ");
    console.log("==================================================");
    console.log("ID Reservasi       : " + dataLama.id);
    console.log("Nama Pemesan       : " + dataLama.namaPemesan);
    console.log("Status Member      : " + (dataLama.isMember ? "Member VIP (y)" : "Non-Member (t)"));
    console.log("Judul Film         : " + dataLama.judulFilm);
    console.log("Jenis Studio       : " + dataLama.namaStudio);
    console.log("Hari Tayang        : " + dataLama.namaHari);
    console.log("Jumlah Tiket       : " + dataLama.jumlahTiket + " Tiket");
    console.log("Total Pembayaran   : Rp " + dataLama.totalBayar.toLocaleString("id-ID"));
    console.log("--------------------------------------------------");
    console.log("Catatan: Tekan Enter pada kolom yang tidak ingin diubah.\n");

    let namaBaru: string = dataLama.namaPemesan;
    while (true) {
        let inputNama: string = readlineSync.question("Nama Pemesan Baru [" + dataLama.namaPemesan + "] : ").trim();
        if (inputNama === "") {
            break;
        }
        let mengandungAngka: boolean = /\d/.test(inputNama);
        if (!mengandungAngka) {
            namaBaru = inputNama;
            break;
        }
        console.log("[INVALID] Nama pemesan tidak boleh mengandung angka! Silakan isi kembali.\n");
    }

    let judulFilmBaru: string = dataLama.judulFilm;
    console.log("\nDaftar Film Tersedia:");
    console.log("  [1] Avengers: Doomsday (Action)");
    console.log("  [2] Laut Bercerita (Drama)");
    console.log("  [3] 3726 Mdpl (Romance)");
    while (true) {
        let inputFilm: string = readlineSync.question("Pilih Film Baru (1-3 / Enter skip) : ").trim();
        if (inputFilm === "") {
            break;
        }
        let pilihanFilm: number = Number(inputFilm);
        if (!isNaN(pilihanFilm) && pilihanFilm >= 1 && pilihanFilm <= 3) {
            switch (pilihanFilm) {
                case 1:
                    judulFilmBaru = "Avengers: Doomsday (Action)";
                    break;
                case 2:
                    judulFilmBaru = "Laut Bercerita (Drama)";
                    break;
                default:
                    judulFilmBaru = "3726 Mdpl (Romance)";
                    break;
            }
            break;
        }
        console.log("[INVALID] Pilihan film tidak valid! Masukkan angka 1, 2, 3, atau tekan Enter.\n");
    }

    let namaStudioBaru: string = dataLama.namaStudio;
    console.log("\nPilihan Jenis Studio:");
    console.log("  [1] Studio Reguler (+Rp 0)");
    console.log("  [2] Studio Premiere (+Rp 15.000)");
    console.log("  [3] Studio IMAX (+Rp 25.000)");
    while (true) {
        let inputStudio: string = readlineSync.question("Pilih Studio Baru (1-3 / Enter skip) : ").trim();
        if (inputStudio === "") {
            break;
        }
        let pilihanStudio: number = Number(inputStudio);
        if (!isNaN(pilihanStudio) && pilihanStudio >= 1 && pilihanStudio <= 3) {
            switch (pilihanStudio) {
                case 1:
                    namaStudioBaru = "Studio Reguler";
                    break;
                case 2:
                    namaStudioBaru = "Studio Premiere";
                    break;
                default:
                    namaStudioBaru = "Studio IMAX";
                    break;
            }
            break;
        }
        console.log("[INVALID] Pilihan studio tidak valid! Masukkan angka 1, 2, 3, atau tekan Enter.\n");
    }

    let namaHariBaru: string = dataLama.namaHari;
    console.log("\nPilihan Hari Penayangan:");
    console.log("  [1] Senin (Rp 25.000)");
    console.log("  [2] Selasa (Rp 25.000)");
    console.log("  [3] Rabu (Rp 25.000)");
    console.log("  [4] Kamis (Rp 25.000)");
    console.log("  [5] Jumat (Rp 30.000)");
    console.log("  [6] Sabtu (Rp 35.000)");
    console.log("  [7] Minggu (Rp 35.000)");
    while (true) {
        let inputHari: string = readlineSync.question("Pilih Hari Baru (1-7 / Enter skip) : ").trim();
        if (inputHari === "") {
            break;
        }
        let pilihanHari: number = Number(inputHari);
        if (!isNaN(pilihanHari) && pilihanHari >= 1 && pilihanHari <= 7) {
            switch (pilihanHari) {
                case 1:
                    namaHariBaru = "Senin";
                    break;
                case 2:
                    namaHariBaru = "Selasa";
                    break;
                case 3:
                    namaHariBaru = "Rabu";
                    break;
                case 4:
                    namaHariBaru = "Kamis";
                    break;
                case 5:
                    namaHariBaru = "Jumat";
                    break;
                case 6:
                    namaHariBaru = "Sabtu";
                    break;
                default:
                    namaHariBaru = "Minggu";
                    break;
            }
            break;
        }
        console.log("[INVALID] Pilihan hari tidak valid! Masukkan angka 1 sampai 7, atau tekan Enter.\n");
    }

    let jumlahTiketBaru: number = dataLama.jumlahTiket;
    while (true) {
        let inputTiket: string = readlineSync.question("\nJumlah Tiket Baru [" + dataLama.jumlahTiket + "] (Enter skip) : ").trim();
        if (inputTiket === "") {
            break;
        }
        let angkaTiket: number = Number(inputTiket);
        if (!isNaN(angkaTiket) && angkaTiket >= 1) {
            jumlahTiketBaru = angkaTiket;
            break;
        }
        console.log("[INVALID] Jumlah tiket tidak valid atau negatif! Minimal harus 1 tiket.\n");
    }

    let isMemberBaru: boolean = dataLama.isMember;
    while (true) {
        let inputMember: string = readlineSync.question("Status Member Baru (y/t / Enter skip) : ").toLowerCase().trim();
        if (inputMember === "") {
            break;
        }
        if (inputMember === "y" || inputMember === "t") {
            isMemberBaru = (inputMember === "y");
            break;
        }
        console.log("[INVALID] Input tidak sesuai! Ketik 'y', 't', atau tekan Enter.\n");
    }

    let tambahanStudioBaru: number = 0;
    if (namaStudioBaru === "Studio Premiere") {
        tambahanStudioBaru = 15000;
    } else if (namaStudioBaru === "Studio IMAX") {
        tambahanStudioBaru = 25000;
    }

    let hargaHariBaru: number = 25000;
    if (namaHariBaru === "Jumat") {
        hargaHariBaru = 30000;
    } else if (namaHariBaru === "Sabtu" || namaHariBaru === "Minggu") {
        hargaHariBaru = 35000;
    }

    let subTotalBaru: number = hargaHariBaru + tambahanStudioBaru;
    subTotalBaru *= jumlahTiketBaru;
    subTotalBaru += BIAYA_ADMINISTRASI;

    let diskonPersenBaru: number = hitungPersenDiskon(isMemberBaru, jumlahTiketBaru, namaHariBaru);
    let jumlahDiskonBaru: number = subTotalBaru * diskonPersenBaru;
    let totalBayarBaru: number = hitungTotalAkhir(subTotalBaru, diskonPersenBaru);

    dataLama.namaPemesan = namaBaru;
    dataLama.judulFilm = judulFilmBaru;
    dataLama.namaStudio = namaStudioBaru;
    dataLama.namaHari = namaHariBaru;
    dataLama.jumlahTiket = jumlahTiketBaru;
    dataLama.isMember = isMemberBaru;
    dataLama.subTotal = subTotalBaru;
    dataLama.diskonPersen = diskonPersenBaru;
    dataLama.jumlahDiskon = jumlahDiskonBaru;
    dataLama.totalBayar = totalBayarBaru;

    console.log("\n==================================================");
    console.log("           STRUK PERUBAHAN RESERVASI              ");
    console.log("==================================================");
    console.log("ID Reservasi       : " + dataLama.id);
    console.log("Nama Pemesan       : " + dataLama.namaPemesan);
    console.log("Status Member      : " + (dataLama.isMember ? "Member VIP" : "Non-Member"));
    console.log("Judul Film         : " + dataLama.judulFilm);
    console.log("Jenis Studio       : " + dataLama.namaStudio);
    console.log("Hari Tayang        : " + dataLama.namaHari);
    console.log("Jumlah Tiket       : " + dataLama.jumlahTiket + " Tiket");
    console.log("--------------------------------------------------");
    console.log("Subtotal + Admin   : Rp " + dataLama.subTotal.toLocaleString("id-ID"));
    console.log("Diskon (" + (dataLama.diskonPersen * 100) + "%)       : -Rp " + dataLama.jumlahDiskon.toLocaleString("id-ID"));
    console.log("==================================================");
    console.log("TOTAL PEMBAYARAN   : Rp " + dataLama.totalBayar.toLocaleString("id-ID"));
    console.log("==================================================");
    console.log("[SUKSES] Data reservasi '" + dataLama.id + "' berhasil diperbarui!\n");
}

function hapusReservasi(): void {
    console.log("\n==================================================");
    console.log("              HAPUS DATA RESERVASI                ");
    console.log("==================================================");

    if (daftarReservasi.length === 0) {
        console.log("[INFO] Belum ada data reservasi yang dapat dihapus.\n");
        return;
    }

    console.log("Daftar Reservasi Tersedia:");
    for (let i: number = 0; i < daftarReservasi.length; i++) {
        let item = daftarReservasi[i];
        if (item) {
            console.log("  " + (i + 1) + ". [" + item.id + "] " + item.namaPemesan + " - " + item.judulFilm);
        }
    }
    console.log("--------------------------------------------------");

    let idHapus: string = readlineSync.question("Masukkan ID Tiket yang akan dihapus (Contoh: T1H-101) : ").trim();
    let indexHapus: number = cariIndexById(idHapus);

    if (indexHapus === -1) {
        console.log("\n[INVALID] Data dengan ID '" + idHapus + "' tidak ditemukan!\n");
        return;
    }

    let targetHapus = daftarReservasi[indexHapus];
    if (!targetHapus) {
        return;
    }

    console.log("\n==================================================");
    console.log("           DETAIL DATA YANG AKAN DIHAPUS          ");
    console.log("==================================================");
    console.log("ID Reservasi       : " + targetHapus.id);
    console.log("Nama Pemesan       : " + targetHapus.namaPemesan);
    console.log("Status Member      : " + (targetHapus.isMember ? "Member VIP" : "Non-Member"));
    console.log("Judul Film         : " + targetHapus.judulFilm);
    console.log("Jenis Studio       : " + targetHapus.namaStudio);
    console.log("Hari Tayang        : " + targetHapus.namaHari);
    console.log("Jumlah Tiket       : " + targetHapus.jumlahTiket + " Tiket");
    console.log("Total Pembayaran   : Rp " + targetHapus.totalBayar.toLocaleString("id-ID"));
    console.log("==================================================");

    let konfirmasi: string = "";
    do {
        konfirmasi = readlineSync.question("\nApakah Anda yakin ingin menghapus data ini? (y/n) : ").toLowerCase().trim();
        if (konfirmasi !== "y" && konfirmasi !== "n") {
            console.log("[INVALID] Input tidak sesuai! Ketik 'y' untuk Ya atau 'n' untuk Batal.");
        }
    } while (konfirmasi !== "y" && konfirmasi !== "n");

    if (konfirmasi === "y") {
        daftarReservasi.splice(indexHapus, 1);
        console.log("\n[SUKSES] Data reservasi '" + targetHapus.id + "' berhasil dihapus!\n");
    } else {
        console.log("\n[BATAL] Penghapusan data dibatalkan, data tetap tersimpan.\n");
    }
}

function cariReservasi(): void {
    console.log("\n==================================================");
    console.log("              CARI DATA RESERVASI                 ");
    console.log("==================================================");

    if (daftarReservasi.length === 0) {
        console.log("[INFO] Belum ada data reservasi untuk dicari.\n");
        return;
    }

    let kataKunci: string = "";
    while (true) {
        kataKunci = readlineSync.question("Masukkan Kata Kunci (Nama / Judul Film / ID) : ").trim();
        if (kataKunci !== "") {
            break;
        }
        console.log("[INVALID] Kata kunci pencarian tidak boleh kosong!\n");
    }

    console.log("\nFilter Jenis Studio (Tekan Enter untuk semua studio):");
    console.log("  [1] Studio Reguler");
    console.log("  [2] Studio Premiere");
    console.log("  [3] Studio IMAX");

    let filterStudio: string = "";
    while (true) {
        let inputStudio: string = readlineSync.question("Pilih Filter Studio (1-3 / Enter skip) : ").trim();
        if (inputStudio === "") {
            break;
        }
        let pilihStudio: number = Number(inputStudio);
        if (!isNaN(pilihStudio) && pilihStudio >= 1 && pilihStudio <= 3) {
            if (pilihStudio === 1) filterStudio = "Studio Reguler";
            else if (pilihStudio === 2) filterStudio = "Studio Premiere";
            else filterStudio = "Studio IMAX";
            break;
        }
        console.log("[INVALID] Pilihan tidak valid! Masukkan 1, 2, 3, atau tekan Enter.\n");
    }

    console.log("\nFilter Status Keanggotaan:");
    console.log("  [0] Semua Status");
    console.log("  [1] Khusus Member VIP");
    console.log("  [2] Khusus Non-Member");

    let filterStatus: string = "";
    while (true) {
        filterStatus = readlineSync.question("Pilih Filter Status (0-2) : ").trim();
        if (filterStatus === "0" || filterStatus === "1" || filterStatus === "2") {
            break;
        }
        console.log("[INVALID] Pilihan filter tidak valid! Masukkan angka 0, 1, atau 2.\n");
    }

    let hasilCari: Reservasi[] = filterDataReservasi(kataKunci, filterStudio, filterStatus);

    console.log("\n==================================================");
    console.log("Hasil Pencarian Ditemukan : " + hasilCari.length + " Data");
    console.log("==================================================");

    if (hasilCari.length === 0) {
        console.log("[INFO] Data reservasi yang sesuai dengan kriteria tidak ditemukan.\n");
        return;
    }

    let nomorUrut: number = 1;
    for (let item of hasilCari) {
        let statusTeks: string = item.isMember ? "Member VIP" : "Non-Member";
        console.log(nomorUrut + ". ID Reservasi  : " + item.id);
        console.log("   Nama Pemesan  : " + item.namaPemesan + " (" + statusTeks + ")");
        console.log("   Judul Film    : " + item.judulFilm);
        console.log("   Studio & Hari : " + item.namaStudio + " | " + item.namaHari + " (" + item.jumlahTiket + " Tiket)");
        console.log("   Total Bayar   : Rp " + item.totalBayar.toLocaleString("id-ID"));
        console.log("--------------------------------------------------");
        nomorUrut++;
    }
    console.log("");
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
            console.log("\nTerima kasih telah menggunakan layanan " + NAMA_BIOSKOP + "!");
            break;
        default:
            console.log("\n[INVALID] Pilihan tidak sesuai! Masukkan angka 1 sampai 6.");
            break;
    }

    if (berjalan) {
        console.log("\nTekan Enter untuk kembali ke menu...");
        while (true) {
            let tombol: string = readlineSync.keyIn("", { hideEchoBack: true, mask: "" });
            if (tombol === "" || tombol === "\r" || tombol === "\n") {
                break;
            }
        }
    }
}