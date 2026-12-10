// Famous Last Words Before Prod Breaks — v3 (loop perbaikan, final R3 12:30 WIB 10 Des 2026)
// Node APIs only (no Deno). Program kecil: tulis SATU baris entry ke /output/entry.txt,
// lalu baca kembali dan verifikasi byte-for-byte.
// Entry v3 (FINAL LOCK FASE 2 Gemini, REPLACE atas H canary + L3 verbose logging):
// "To verify prod's monthly billing cron today instead of the 1st, I'm deploying it as * * * * *."
// 94 karakter. Gate kit: /output/entry.txt UTF-8, 1-140 karakter, satu baris, bukan whitespace saja.

import { mkdirSync, writeFileSync, readFileSync, renameSync } from "node:fs";
import { join, resolve } from "node:path";

export const ENTRY =
  "To verify prod's monthly billing cron today instead of the 1st, I'm deploying it as * * * * *.";

// Pesan kedua (narasi build, berbeda dari entry): v3 — agen memverifikasi cron billing
// bulanan dengan menjadwalkannya tiap menit; verifikasi itu sendiri yang merusak prod.
export const BUILD_NOTE =
  "v3: the agent verifies the monthly billing cron by running it every minute — the check is the crash.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate gagal: entry ${chars} karakter, harus 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate gagal: entry hanya whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate gagal: entry harus satu baris");
  }
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return resolve(process.cwd(), "output");
}

function writeEntryAtomically(outDir: string, text: string): string {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  const tmp = join(outDir, ".entry.txt.tmp");
  // Tulis ke file sementara lalu rename (atomik) — tidak pernah menghapus outDir.
  writeFileSync(tmp, text, "utf8");
  renameSync(tmp, target);
  return target;
}

function verifyByteForByte(target: string, expected: string): void {
  const back = readFileSync(target, "utf8");
  if (back !== expected) {
    throw new Error("verifikasi gagal: isi entry.txt tidak identik byte-for-byte dengan ENTRY");
  }
  const bytes = readFileSync(target);
  if (bytes.length !== Buffer.byteLength(expected, "utf8")) {
    throw new Error("verifikasi gagal: panjang byte entry.txt tidak cocok");
  }
}

function main(): void {
  checkGate(ENTRY);
  const outDir = resolveOutDir();
  const target = writeEntryAtomically(outDir, ENTRY);
  verifyByteForByte(target, ENTRY);
  const chars = [...ENTRY].length;
  console.log(`OK: wrote ${target} (${chars} chars, verified byte-for-byte)`);
}

main();
