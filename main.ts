// Famous Last Words Before Prod Breaks — v-next entry (make.fun)
// The last words a dev says right before production breaks.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Prod's disk hit 99%, so I'm turning on verbose file logging now to see what's filling it up.";

const BUILD_NOTE =
  "v-next: the dev fights a full disk by logging even harder — the cure is the cause.";

// Gate RULES.txt: /output/entry.txt UTF-8, 1-140 karakter, bukan whitespace-only.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`Entry harus 1-140 karakter, dapat ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry tidak boleh hanya whitespace");
}

// Resolusi direktori output eksplisit: pakai $MAKEFUN_OUTPUT_DIR bila diset,
// kalau tidak, fallback ke /output (direktori grader) dan beri tahu lewat log.
function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    console.log(`Output dir dari MAKEFUN_OUTPUT_DIR: ${fromEnv}`);
    return fromEnv;
  }
  console.log("MAKEFUN_OUTPUT_DIR tidak diset — fallback ke /output");
  return "/output";
}

try {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Tulis atomik: tulis ke file temp lalu rename, supaya tidak ada entry setengah tulis.
  const tmpPath = `${outPath}.tmp-${process.pid}`;
  writeFileSync(tmpPath, ENTRY, "utf8");
  renameSync(tmpPath, outPath);
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
  console.log(BUILD_NOTE);
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(
    "GAGAL menulis entry: tidak bisa membuat direktori output atau menulis entry.txt. " +
      `Periksa izin tulis direktori output (MAKEFUN_OUTPUT_DIR atau /output). Detail: ${msg}`,
  );
  process.exit(1);
}
