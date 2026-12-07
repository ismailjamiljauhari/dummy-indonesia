"use strict";

const D = require("./data");

// PRNG deterministik (mulberry32): seed yang sama → data yang sama.
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFrom(value) {
  if (typeof value === "number" && Number.isFinite(value)) return Math.floor(value);
  if (typeof value === "string") {
    let h = 2166136261;
    for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  return Math.floor(Math.random() * 2 ** 32);
}

const pad = (n, len) => String(n).padStart(len, "0");
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "");

/**
 * Membuat generator data dummy.
 * @param {{ seed?: number|string }} [options]
 */
function createDummy(options = {}) {
  const rand = mulberry32(seedFrom(options.seed));
  const int = (min, max) => min + Math.floor(rand() * (max - min + 1));
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const letters = (n) => Array.from({ length: n }, () => String.fromCharCode(65 + int(0, 25))).join("");

  function jenisKelamin() {
    return rand() < 0.5 ? "L" : "P";
  }

  function nama(opts = {}) {
    const jk = opts.jenisKelamin || jenisKelamin();
    const depan = pick(jk === "P" ? D.NAMA_DEPAN_WANITA : D.NAMA_DEPAN_PRIA);
    const belakangPool = jk === "P" && rand() < 0.5 ? D.NAMA_BELAKANG_WANITA : D.NAMA_BELAKANG;
    const r = rand();
    if (r < 0.15) return depan; // nama tunggal, umum di Indonesia
    if (r < 0.35) {
      const tengahPool = jk === "P" ? D.NAMA_DEPAN_WANITA : D.NAMA_DEPAN_PRIA;
      let tengah = pick(tengahPool);
      if (tengah === depan) tengah = pick(tengahPool);
      return `${depan} ${tengah} ${pick(belakangPool)}`;
    }
    return `${depan} ${pick(belakangPool)}`;
  }

  function email(opts = {}) {
    const n = opts.nama || nama();
    const parts = n.split(" ").map(slug).filter(Boolean);
    const sep = pick([".", "_", ""]);
    const base = parts.length > 1 && rand() < 0.7 ? `${parts[0]}${sep}${parts[parts.length - 1]}` : parts[0];
    const suffix = rand() < 0.6 ? String(int(1, 999)) : "";
    return `${base}${suffix}@${opts.domain || pick(D.DOMAIN_EMAIL)}`;
  }

  /**
   * @param {{ operator?: string, format?: "lokal"|"internasional"|"62" }} [opts]
   */
  function noHp(opts = {}) {
    const op = opts.operator && D.OPERATOR[opts.operator] ? opts.operator : pick(Object.keys(D.OPERATOR));
    const prefix = pick(D.OPERATOR[op]);
    const restLen = int(7, 8); // total 11–12 digit
    let rest = "";
    for (let i = 0; i < restLen; i++) rest += int(0, 9);
    const lokal = prefix + rest;
    if (opts.format === "internasional") return "+62" + lokal.slice(1);
    if (opts.format === "62") return "62" + lokal.slice(1);
    return lokal;
  }

  function operatorHp() {
    return pick(Object.keys(D.OPERATOR));
  }

  function alamat(opts = {}) {
    const k = opts.kota ? D.KOTA.find((x) => x.kota.toLowerCase() === String(opts.kota).toLowerCase()) || pick(D.KOTA) : pick(D.KOTA);
    const jalan = `${pick(D.JALAN)} No. ${int(1, 250)}`;
    const rt = pad(int(1, 15), 3);
    const rw = pad(int(1, 12), 3);
    const kodePos = String(int(k.kodePos[0], k.kodePos[1]));
    return {
      jalan,
      rt,
      rw,
      kota: k.kota,
      provinsi: k.provinsi,
      kodePos,
      lengkap: `${jalan}, RT ${rt}/RW ${rw}, ${k.kota}, ${k.provinsi} ${kodePos}`
    };
  }

  /** Tanggal lahir (YYYY-MM-DD) untuk umur minUmur..maxUmur pada tanggal acuan. */
  function tanggalLahir(opts = {}) {
    const min = opts.minUmur ?? 18;
    const max = opts.maxUmur ?? 60;
    const ref = opts.acuan ? new Date(opts.acuan) : new Date();
    const umur = int(min, max);
    const d = new Date(Date.UTC(ref.getUTCFullYear() - umur, int(0, 11), 1));
    const hariMax = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
    d.setUTCDate(int(1, hariMax));
    return d.toISOString().slice(0, 10);
  }

  function perusahaan() {
    const bentuk = pick(D.PERUSAHAAN_BENTUK);
    const a = pick(D.PERUSAHAAN_KATA);
    let b = pick(D.PERUSAHAAN_KATA);
    if (b === a) b = pick(D.PERUSAHAAN_KATA);
    const tiga = rand() < 0.4 ? " " + pick(D.PERUSAHAAN_KATA) : "";
    const tbk = bentuk === "PT" && rand() < 0.1 ? " Tbk" : "";
    return `${bentuk} ${a} ${b}${tiga}${tbk}`;
  }

  function pekerjaan() {
    return pick(D.PEKERJAAN);
  }

  function platNomor() {
    return `${pick(D.PLAT)} ${int(1, 9999)} ${letters(int(1, 3))}`;
  }

  /** Nominal rupiah bulat (kelipatan `kelipatan`). */
  function nominal(opts = {}) {
    const min = opts.min ?? 10000;
    const max = opts.max ?? 10000000;
    const step = opts.kelipatan ?? 500;
    return Math.round(int(min, max) / step) * step;
  }

  function orang(opts = {}) {
    const jk = opts.jenisKelamin || jenisKelamin();
    const n = nama({ jenisKelamin: jk });
    return {
      nama: n,
      jenisKelamin: jk,
      tanggalLahir: tanggalLahir(opts),
      email: email({ nama: n, domain: opts.domain }),
      noHp: noHp({ format: opts.formatHp }),
      alamat: alamat({ kota: opts.kota }),
      pekerjaan: pekerjaan()
    };
  }

  /** Buat `n` item sekaligus: banyak(5, d.orang) */
  function banyak(n, fn, ...args) {
    return Array.from({ length: n }, () => fn(...args));
  }

  return {
    nama, jenisKelamin, email, noHp, operatorHp, alamat, tanggalLahir,
    perusahaan, pekerjaan, platNomor, nominal, orang, banyak,
    angka: int, pilih: pick
  };
}

const defaultInstance = createDummy();

exports.createDummy = createDummy;
exports.data = D;
exports.nama = defaultInstance.nama;
exports.jenisKelamin = defaultInstance.jenisKelamin;
exports.email = defaultInstance.email;
exports.noHp = defaultInstance.noHp;
exports.operatorHp = defaultInstance.operatorHp;
exports.alamat = defaultInstance.alamat;
exports.tanggalLahir = defaultInstance.tanggalLahir;
exports.perusahaan = defaultInstance.perusahaan;
exports.pekerjaan = defaultInstance.pekerjaan;
exports.platNomor = defaultInstance.platNomor;
exports.nominal = defaultInstance.nominal;
exports.orang = defaultInstance.orang;
exports.banyak = defaultInstance.banyak;
