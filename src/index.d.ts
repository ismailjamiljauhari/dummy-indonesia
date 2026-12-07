export type JenisKelamin = "L" | "P";
export type Operator = "Telkomsel" | "Indosat" | "XL" | "Axis" | "Tri" | "Smartfren";

export interface Alamat {
  jalan: string;
  rt: string;
  rw: string;
  kota: string;
  provinsi: string;
  kodePos: string;
  lengkap: string;
}

export interface Orang {
  nama: string;
  jenisKelamin: JenisKelamin;
  tanggalLahir: string;
  email: string;
  noHp: string;
  alamat: Alamat;
  pekerjaan: string;
}

export interface Dummy {
  nama(opts?: { jenisKelamin?: JenisKelamin }): string;
  jenisKelamin(): JenisKelamin;
  email(opts?: { nama?: string; domain?: string }): string;
  noHp(opts?: { operator?: Operator; format?: "lokal" | "internasional" | "62" }): string;
  operatorHp(): Operator;
  alamat(opts?: { kota?: string }): Alamat;
  tanggalLahir(opts?: { minUmur?: number; maxUmur?: number; acuan?: string | Date }): string;
  perusahaan(): string;
  pekerjaan(): string;
  platNomor(): string;
  nominal(opts?: { min?: number; max?: number; kelipatan?: number }): number;
  orang(opts?: {
    jenisKelamin?: JenisKelamin;
    minUmur?: number;
    maxUmur?: number;
    acuan?: string | Date;
    domain?: string;
    kota?: string;
    formatHp?: "lokal" | "internasional" | "62";
  }): Orang;
  banyak<A extends unknown[], R>(n: number, fn: (...args: A) => R, ...args: A): R[];
  angka(min: number, max: number): number;
  pilih<T>(arr: readonly T[]): T;
}

export function createDummy(options?: { seed?: number | string }): Dummy;

export const nama: Dummy["nama"];
export const jenisKelamin: Dummy["jenisKelamin"];
export const email: Dummy["email"];
export const noHp: Dummy["noHp"];
export const operatorHp: Dummy["operatorHp"];
export const alamat: Dummy["alamat"];
export const tanggalLahir: Dummy["tanggalLahir"];
export const perusahaan: Dummy["perusahaan"];
export const pekerjaan: Dummy["pekerjaan"];
export const platNomor: Dummy["platNomor"];
export const nominal: Dummy["nominal"];
export const orang: Dummy["orang"];
export const banyak: Dummy["banyak"];
export const data: Record<string, unknown>;
