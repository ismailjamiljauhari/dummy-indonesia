"use strict";

exports.NAMA_DEPAN_PRIA = [
  "Budi", "Agus", "Andi", "Rizky", "Dimas", "Fajar", "Hendra", "Joko", "Bayu", "Arif",
  "Eko", "Yusuf", "Ilham", "Reza", "Bagus", "Teguh", "Wahyu", "Gilang", "Aditya", "Ahmad",
  "Muhammad", "Rudi", "Slamet", "Putu", "Made", "Iwan", "Hadi", "Danu", "Rafi", "Farhan",
  "Kevin", "Daniel", "Yohanes", "Stefanus", "Hendrik", "Rangga", "Galih", "Fikri", "Taufik", "Irfan"
];

exports.NAMA_DEPAN_WANITA = [
  "Siti", "Dewi", "Sri", "Ayu", "Putri", "Rina", "Nur", "Fitri", "Indah", "Wulan",
  "Rahma", "Lestari", "Anisa", "Nabila", "Citra", "Dian", "Maya", "Ratna", "Yuliani", "Kartika",
  "Intan", "Nadia", "Salsabila", "Aulia", "Melati", "Maria", "Theresia", "Grace", "Novi", "Eka",
  "Kadek", "Komang", "Annisa", "Zahra", "Laras", "Tiara", "Febri", "Mega", "Rani", "Shinta"
];

exports.NAMA_BELAKANG = [
  "Pratama", "Saputra", "Wijaya", "Santoso", "Hidayat", "Nugroho", "Kurniawan", "Setiawan", "Siregar", "Nasution",
  "Harahap", "Simanjuntak", "Sitompul", "Lubis", "Situmorang", "Tanjung", "Gunawan", "Hakim", "Ramadhan", "Firmansyah",
  "Permana", "Sutanto", "Halim", "Wibowo", "Purnomo", "Susanto", "Kusuma", "Hartono", "Rahman", "Syahputra",
  "Manurung", "Pangaribuan", "Sihombing", "Pardede", "Tambunan", "Panjaitan", "Hutapea", "Ginting", "Sembiring", "Tarigan"
];

exports.NAMA_BELAKANG_WANITA = [
  "Lestari", "Rahmawati", "Puspitasari", "Wulandari", "Anggraini", "Safitri", "Permatasari", "Maharani",
  "Kusumawati", "Novitasari", "Handayani", "Sari", "Ramadhani", "Utami", "Pertiwi", "Oktaviani"
];

exports.JALAN = [
  "Jl. Jenderal Sudirman", "Jl. M.H. Thamrin", "Jl. Gatot Subroto", "Jl. Diponegoro", "Jl. Ahmad Yani",
  "Jl. Pahlawan", "Jl. Merdeka", "Jl. Gajah Mada", "Jl. Hayam Wuruk", "Jl. Imam Bonjol",
  "Jl. Cendrawasih", "Jl. Melati", "Jl. Kenanga", "Jl. Mawar", "Jl. Anggrek",
  "Jl. R.A. Kartini", "Jl. Pemuda", "Jl. Veteran", "Jl. Cempaka", "Jl. Pattimura",
  "Jl. Teuku Umar", "Jl. Sisingamangaraja", "Jl. Sultan Hasanuddin", "Jl. Dr. Sutomo", "Jl. Pangeran Antasari",
  "Jl. Kebon Jeruk", "Jl. Flamboyan", "Jl. Nusantara", "Jl. Siliwangi", "Jl. Raya Pos"
];

// Rentang kode pos per kota: realistis, tapi tidak dijamin setiap angka dalam rentang terdaftar.
exports.KOTA = [
  { kota: "Jakarta Pusat", provinsi: "DKI Jakarta", kodePos: [10110, 10730] },
  { kota: "Jakarta Barat", provinsi: "DKI Jakarta", kodePos: [11110, 11850] },
  { kota: "Jakarta Selatan", provinsi: "DKI Jakarta", kodePos: [12110, 12960] },
  { kota: "Jakarta Timur", provinsi: "DKI Jakarta", kodePos: [13110, 13960] },
  { kota: "Jakarta Utara", provinsi: "DKI Jakarta", kodePos: [14110, 14460] },
  { kota: "Bandung", provinsi: "Jawa Barat", kodePos: [40111, 40295] },
  { kota: "Bogor", provinsi: "Jawa Barat", kodePos: [16111, 16169] },
  { kota: "Depok", provinsi: "Jawa Barat", kodePos: [16411, 16519] },
  { kota: "Bekasi", provinsi: "Jawa Barat", kodePos: [17111, 17148] },
  { kota: "Cirebon", provinsi: "Jawa Barat", kodePos: [45111, 45146] },
  { kota: "Tangerang", provinsi: "Banten", kodePos: [15111, 15159] },
  { kota: "Tangerang Selatan", provinsi: "Banten", kodePos: [15310, 15437] },
  { kota: "Serang", provinsi: "Banten", kodePos: [42111, 42191] },
  { kota: "Semarang", provinsi: "Jawa Tengah", kodePos: [50111, 50279] },
  { kota: "Surakarta", provinsi: "Jawa Tengah", kodePos: [57111, 57149] },
  { kota: "Yogyakarta", provinsi: "DI Yogyakarta", kodePos: [55111, 55271] },
  { kota: "Sleman", provinsi: "DI Yogyakarta", kodePos: [55511, 55584] },
  { kota: "Surabaya", provinsi: "Jawa Timur", kodePos: [60111, 60299] },
  { kota: "Malang", provinsi: "Jawa Timur", kodePos: [65111, 65148] },
  { kota: "Sidoarjo", provinsi: "Jawa Timur", kodePos: [61211, 61274] },
  { kota: "Denpasar", provinsi: "Bali", kodePos: [80111, 80239] },
  { kota: "Medan", provinsi: "Sumatera Utara", kodePos: [20111, 20373] },
  { kota: "Palembang", provinsi: "Sumatera Selatan", kodePos: [30111, 30269] },
  { kota: "Padang", provinsi: "Sumatera Barat", kodePos: [25111, 25239] },
  { kota: "Pekanbaru", provinsi: "Riau", kodePos: [28111, 28299] },
  { kota: "Batam", provinsi: "Kepulauan Riau", kodePos: [29411, 29469] },
  { kota: "Bandar Lampung", provinsi: "Lampung", kodePos: [35111, 35245] },
  { kota: "Banda Aceh", provinsi: "Aceh", kodePos: [23111, 23128] },
  { kota: "Pontianak", provinsi: "Kalimantan Barat", kodePos: [78111, 78244] },
  { kota: "Banjarmasin", provinsi: "Kalimantan Selatan", kodePos: [70111, 70249] },
  { kota: "Balikpapan", provinsi: "Kalimantan Timur", kodePos: [76111, 76136] },
  { kota: "Samarinda", provinsi: "Kalimantan Timur", kodePos: [75111, 75251] },
  { kota: "Makassar", provinsi: "Sulawesi Selatan", kodePos: [90111, 90245] },
  { kota: "Manado", provinsi: "Sulawesi Utara", kodePos: [95111, 95256] },
  { kota: "Mataram", provinsi: "Nusa Tenggara Barat", kodePos: [83111, 83127] },
  { kota: "Kupang", provinsi: "Nusa Tenggara Timur", kodePos: [85111, 85228] },
  { kota: "Ambon", provinsi: "Maluku", kodePos: [97111, 97237] },
  { kota: "Jayapura", provinsi: "Papua", kodePos: [99111, 99225] }
];

// Prefix nomor seluler per operator.
exports.OPERATOR = {
  Telkomsel: ["0811", "0812", "0813", "0821", "0822", "0823", "0851", "0852", "0853"],
  Indosat: ["0814", "0815", "0816", "0855", "0856", "0857", "0858"],
  XL: ["0817", "0818", "0819", "0859", "0877", "0878"],
  Axis: ["0831", "0832", "0833", "0838"],
  Tri: ["0895", "0896", "0897", "0898", "0899"],
  Smartfren: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"]
};

exports.PERUSAHAAN_BENTUK = ["PT", "PT", "PT", "CV", "UD"];
exports.PERUSAHAAN_KATA = [
  "Maju", "Jaya", "Sentosa", "Abadi", "Makmur", "Sejahtera", "Berkah", "Mandiri", "Nusantara", "Karya",
  "Sukses", "Indah", "Prima", "Utama", "Bersama", "Gemilang", "Cahaya", "Sinar", "Mulia", "Persada",
  "Teknologi", "Digital", "Solusi", "Global", "Sumber", "Agung", "Lestari", "Perkasa", "Andalan", "Cipta"
];

exports.PEKERJAAN = [
  "Karyawan Swasta", "Pegawai Negeri Sipil", "Wiraswasta", "Guru", "Dosen", "Dokter", "Perawat",
  "Programmer", "Desainer Grafis", "Akuntan", "Petani", "Nelayan", "Pedagang", "Mahasiswa", "Pelajar",
  "Ibu Rumah Tangga", "Driver Ojek Online", "Barista", "Arsitek", "Konsultan", "Content Creator", "Apoteker"
];

// Kode wilayah plat nomor (sebagian, wilayah umum).
exports.PLAT = [
  "A", "B", "B", "B", "D", "E", "F", "T", "Z", "G", "H", "K", "R", "AA", "AD", "AB",
  "L", "M", "N", "P", "S", "W", "AE", "AG", "DK", "DR", "BK", "BB", "BA", "BM", "BP",
  "BH", "BG", "BE", "BL", "KB", "DA", "KH", "KT", "DB", "DD", "DN", "DE", "PA"
];

exports.DOMAIN_EMAIL = ["example.com", "example.co.id", "example.id"];
