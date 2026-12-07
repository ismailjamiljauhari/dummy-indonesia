<div align="center">

# 🇮🇩 dummy-indonesia

**Data dummy yang terasa Indonesia, bukan "John Doe, 123 Main Street".**

Nama, nomor HP sesuai operator, alamat dengan kode pos, perusahaan, dan plat nomor.
Zero dependency, bisa di-seed, dan dilengkapi CLI.

[![CI](https://github.com/ismailjamiljauhari/dummy-indonesia/actions/workflows/ci.yml/badge.svg)](https://github.com/ismailjamiljauhari/dummy-indonesia/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/dummy-indonesia)](https://www.npmjs.com/package/dummy-indonesia)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Bahasa Indonesia](#instalasi) · [English](#english)

</div>

```bash
npx dummy-indonesia orang
```
```json
{
  "nama": "Siti Sembiring",
  "jenisKelamin": "P",
  "tanggalLahir": "1996-08-23",
  "email": "siti489@example.com",
  "noHp": "08184037210",
  "alamat": {
    "jalan": "Jl. Veteran No. 200",
    "rt": "005",
    "rw": "003",
    "kota": "Sleman",
    "provinsi": "DI Yogyakarta",
    "kodePos": "55559",
    "lengkap": "Jl. Veteran No. 200, RT 005/RW 003, Sleman, DI Yogyakarta 55559"
  },
  "pekerjaan": "Pedagang"
}
```

## Instalasi

```bash
npm install --save-dev dummy-indonesia
```

## Pemakaian

```js
const { createDummy } = require("dummy-indonesia");
// atau: import { createDummy } from "dummy-indonesia";

const d = createDummy({ seed: 42 }); // seed sama → data sama (cocok untuk tes & snapshot)

d.nama();                              // "Rizky Pratama"
d.nama({ jenisKelamin: "P" });         // "Dewi Lestari"
d.noHp();                              // "081234567890"
d.noHp({ operator: "Telkomsel", format: "internasional" }); // "+6281234567890"
d.email();                             // "rizky.pratama12@example.com"
d.alamat({ kota: "Bandung" });         // { jalan, rt, rw, kota, provinsi, kodePos, lengkap }
d.tanggalLahir({ minUmur: 20, maxUmur: 30 }); // "2001-04-17"
d.perusahaan();                        // "PT Maju Sentosa Abadi"
d.platNomor();                         // "B 1234 XYZ"
d.nominal({ min: 10000, max: 500000, kelipatan: 1000 }); // 237000
d.orang();                             // objek lengkap seperti contoh di atas

d.banyak(100, d.orang);                // 100 orang sekaligus
```

Tanpa seed, fungsi bisa dipanggil langsung:

```js
const { nama, noHp } = require("dummy-indonesia");
```

## CLI

```bash
npx dummy-indonesia orang 50 --format csv > pelanggan.csv
npx dummy-indonesia hp 10 --seed 1
npx dummy-indonesia alamat 5 --format text
npx dummy-indonesia perusahaan 20
```

Jenis yang tersedia: `orang`, `nama`, `email`, `hp`, `alamat`, `perusahaan`, `plat`. Format keluaran: `json`, `csv`, `text`.

## Contoh: seeding database

```js
// Prisma
const d = createDummy({ seed: "dev" });
await prisma.customer.createMany({
  data: d.banyak(200, () => {
    const o = d.orang();
    return { name: o.nama, email: o.email, phone: o.noHp, city: o.alamat.kota };
  })
});
```

## Catatan

- **Email aman.** Default memakai domain `example.com`, `example.co.id`, dan `example.id` (domain contoh sesuai RFC 2606), jadi email tes tidak akan terkirim ke orang sungguhan. Ganti domainnya dengan `{ domain: "kantor.test" }`.
- **Nomor HP** memakai prefix asli Telkomsel, Indosat, XL, Axis, Tri, dan Smartfren dengan panjang 11–12 digit. Nomornya acak, jadi bisa saja kebetulan milik orang sungguhan. **Jangan kirim SMS/WA ke nomor dummy.**
- **Kode pos** diambil acak dari rentang kode pos kota tersebut. Realistis, tapi tidak dijamin setiap angka terdaftar.
- **Data dummy tidak untuk identitas palsu.** Library ini sengaja tidak membuat NIK atau NPWP. Untuk memvalidasi format NIK/NPWP, pakai [validasi-indonesia](https://github.com/ismailjamiljauhari/validasi-indonesia).

## Kontribusi

Ingin menambah nama daerah (Bugis, Minang, Sunda, Papua…), kota, atau generator baru? PR sangat diterima. Jalankan `npm test` sebelum mengirim.

---

## English

Realistic Indonesian fake data for tests, seeds and demos: names, mobile numbers with real operator prefixes, addresses with postal codes, company names and license plates. Zero dependencies, seedable PRNG, TypeScript types and a CLI.

```bash
npm i -D dummy-indonesia
npx dummy-indonesia orang 10 --format csv
```

```js
const { createDummy } = require("dummy-indonesia");
const d = createDummy({ seed: 42 });
d.orang(); // { nama, jenisKelamin, tanggalLahir, email, noHp, alamat, pekerjaan }
```

## License

[MIT](LICENSE)
