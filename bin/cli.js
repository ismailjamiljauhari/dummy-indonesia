#!/usr/bin/env node
"use strict";

const { createDummy } = require("../src/index");

const HELP = `dummy-indonesia: data dummy khas Indonesia

Pemakaian:
  npx dummy-indonesia <jenis> [jumlah] [--seed N] [--format json|csv|text] [--domain x.com]

Jenis:
  orang       nama, jenis kelamin, tgl lahir, email, HP, alamat, pekerjaan
  nama        nama lengkap
  email       alamat email (default @example.*)
  hp          nomor HP (Telkomsel, Indosat, XL, Axis, Tri, Smartfren)
  alamat      alamat lengkap dengan kode pos
  perusahaan  PT / CV / UD
  plat        plat nomor kendaraan

Contoh:
  npx dummy-indonesia orang 10 --format csv > orang.csv
  npx dummy-indonesia hp 5 --seed 42
`;

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") out.help = true;
    else if (a.startsWith("--")) {
      const [k, v] = a.slice(2).split("=");
      out[k] = v !== undefined ? v : argv[++i];
    } else out._.push(a);
  }
  return out;
}

function flatten(obj, prefix = "") {
  return Object.entries(obj).reduce((acc, [k, v]) => {
    if (v && typeof v === "object") Object.assign(acc, flatten(v, `${prefix}${k}.`));
    else acc[`${prefix}${k}`] = v;
    return acc;
  }, {});
}

const csvCell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));

function main() {
  const args = parseArgs(process.argv.slice(2));
  const [jenis, jumlahArg] = args._;
  if (args.help || !jenis) {
    process.stdout.write(HELP);
    return;
  }
  const n = Math.max(1, Math.min(100000, parseInt(jumlahArg || "1", 10) || 1));
  const d = createDummy({ seed: args.seed !== undefined ? (isNaN(+args.seed) ? args.seed : +args.seed) : undefined });

  const gens = {
    orang: () => d.orang({ domain: args.domain }),
    nama: () => d.nama(),
    email: () => d.email({ domain: args.domain }),
    hp: () => d.noHp({ format: args.hp }),
    alamat: () => d.alamat(),
    perusahaan: () => d.perusahaan(),
    plat: () => d.platNomor()
  };
  const gen = gens[jenis];
  if (!gen) {
    process.stderr.write(`Jenis tidak dikenal: ${jenis}\n\n${HELP}`);
    process.exitCode = 1;
    return;
  }

  const items = Array.from({ length: n }, gen);
  const format = args.format || (typeof items[0] === "object" ? "json" : "text");

  if (format === "json") {
    process.stdout.write(JSON.stringify(n === 1 && !jumlahArg ? items[0] : items, null, 2) + "\n");
  } else if (format === "csv") {
    const rows = items.map((it) => (typeof it === "object" ? flatten(it) : { [jenis]: it }));
    const cols = Object.keys(rows[0]);
    const lines = [cols.join(","), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(","))];
    process.stdout.write(lines.join("\n") + "\n");
  } else {
    process.stdout.write(items.map((it) => (typeof it === "object" ? it.lengkap || JSON.stringify(it) : it)).join("\n") + "\n");
  }
}

main();
