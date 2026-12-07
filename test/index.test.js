const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const { createDummy, data, orang } = require("../src/index");

const ACUAN = "2026-01-01";

test("seed yang sama menghasilkan data yang sama", () => {
  const a = createDummy({ seed: 42 });
  const b = createDummy({ seed: 42 });
  const da = a.banyak(20, a.orang, { acuan: ACUAN });
  assert.equal(da.length, 20);
  assert.deepEqual(da, b.banyak(20, b.orang, { acuan: ACUAN }));
});

test("seed string juga deterministik, seed berbeda menghasilkan data berbeda", () => {
  const x = createDummy({ seed: "abc" });
  const y = createDummy({ seed: "abc" });
  const z = createDummy({ seed: "xyz" });
  const nx = x.banyak(10, x.nama);
  assert.deepEqual(nx, y.banyak(10, y.nama));
  assert.notDeepEqual(nx, z.banyak(10, z.nama));
});

test("nomor HP memakai prefix operator yang valid", () => {
  const d = createDummy({ seed: 1 });
  const prefixes = Object.values(data.OPERATOR).flat();
  for (let i = 0; i < 500; i++) {
    const hp = d.noHp();
    assert.match(hp, /^08\d{9,10}$/);
    assert.ok(prefixes.includes(hp.slice(0, 4)), hp);
  }
  assert.match(d.noHp({ format: "internasional" }), /^\+628\d{8,9}$/);
  assert.match(d.noHp({ format: "62" }), /^628\d{8,9}$/);
  for (let i = 0; i < 50; i++) assert.ok(data.OPERATOR.Tri.includes(d.noHp({ operator: "Tri" }).slice(0, 4)));
});

test("email memakai domain contoh yang aman (RFC 2606)", () => {
  const d = createDummy({ seed: 2 });
  for (let i = 0; i < 200; i++) assert.match(d.email(), /^[a-z0-9._]+@example\.(com|co\.id|id)$/);
  assert.match(d.email({ nama: "Siti Nur Rahma", domain: "kantor.test" }), /^siti.*@kantor\.test$/);
});

test("alamat: kode pos dalam rentang kotanya", () => {
  const d = createDummy({ seed: 3 });
  for (let i = 0; i < 300; i++) {
    const a = d.alamat();
    const k = data.KOTA.find((x) => x.kota === a.kota);
    assert.ok(+a.kodePos >= k.kodePos[0] && +a.kodePos <= k.kodePos[1]);
    assert.match(a.rt, /^\d{3}$/);
    assert.ok(a.lengkap.includes(a.kodePos));
  }
  assert.equal(d.alamat({ kota: "bandung" }).provinsi, "Jawa Barat");
});

test("tanggal lahir valid dan sesuai rentang umur", () => {
  const d = createDummy({ seed: 4 });
  for (let i = 0; i < 300; i++) {
    const t = d.tanggalLahir({ minUmur: 20, maxUmur: 30, acuan: ACUAN });
    const dt = new Date(t + "T00:00:00Z");
    assert.equal(dt.toISOString().slice(0, 10), t);
    const y = dt.getUTCFullYear();
    assert.ok(y >= 1996 && y <= 2006, t);
  }
});

test("orang memiliki semua field dan jenis kelamin dipatuhi", () => {
  const d = createDummy({ seed: 5 });
  const o = d.orang({ jenisKelamin: "P" });
  for (const k of ["nama", "jenisKelamin", "tanggalLahir", "email", "noHp", "alamat", "pekerjaan"]) assert.ok(o[k], k);
  assert.equal(o.jenisKelamin, "P");
  assert.ok(data.NAMA_DEPAN_WANITA.includes(o.nama.split(" ")[0]));
  assert.equal(typeof orang().nama, "string");
});

test("perusahaan, plat nomor, nominal", () => {
  const d = createDummy({ seed: 6 });
  for (let i = 0; i < 200; i++) {
    assert.match(d.perusahaan(), /^(PT|CV|UD) \S+ \S+/);
    assert.match(d.platNomor(), /^[A-Z]{1,2} [1-9]\d{0,3} [A-Z]{1,3}$/);
    const n = d.nominal({ min: 1000, max: 50000, kelipatan: 1000 });
    assert.ok(n % 1000 === 0 && n >= 1000 && n <= 50000);
  }
});

test("CLI: csv dan json", () => {
  const cli = path.join(__dirname, "..", "bin", "cli.js");
  const csv = execFileSync(process.execPath, [cli, "orang", "3", "--seed", "7", "--format", "csv"], { encoding: "utf8" });
  const lines = csv.trim().split("\n");
  assert.equal(lines.length, 4);
  assert.ok(lines[0].startsWith("nama,jenisKelamin,tanggalLahir,email,noHp,alamat.jalan"));
  const json = JSON.parse(execFileSync(process.execPath, [cli, "hp", "5", "--seed", "7", "--format", "json"], { encoding: "utf8" }));
  assert.equal(json.length, 5);
});
