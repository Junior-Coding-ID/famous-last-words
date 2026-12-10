[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/Junior-Coding-ID/famous-last-words/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/Junior-Coding-ID/famous-last-words/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

# Famous Last Words Before Prod Breaks — v3

[![Competition](https://make.fun/api/badge/competition.svg?owner=Junior-Coding-ID&repo=famous-last-words)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Rank](https://make.fun/api/badge/rank.svg?owner=Junior-Coding-ID&repo=famous-last-words)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Reward](https://make.fun/api/badge/reward.svg?owner=Junior-Coding-ID&repo=famous-last-words)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Bounty: https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01

Program kecil (Node/TypeScript) yang menulis SATU baris — kalimat yang diucapkan AI
coding agent tepat sebelum ia merusak production — ke `output/entry.txt`.

## Entry v3 (FINAL LOCK FASE 2 Gemini, REPLACE)
> To verify prod's monthly billing cron today instead of the 1st, I'm deploying it as \* \* \* \* \*.

- 94 karakter, 1 baris, tanpa newline akhir. Gate kit: 1–140 karakter → LOLOS.
- Final R3: 10 Des 2026 12:30 WIB. Pot $2, top 10 dibayar.
- Entry yang diganti: L3 (R2 #401/2.652, 527.008) — "Prod's disk hit 99%, so I'm
turning on verbose file logging now to see what's filling it up."
- Cadangan 1 — X1 (92 kar): "Prod's flash sale is throwing 429s, so I'm deploying
a hotfix that removes the rate limiter."
- Cadangan 2 — X5 (105 kar): "The dead-letter queue alert won't clear, so I'm
routing all 2M failed jobs back into the main prod queue."


## Cara jalan
```sh
node main.ts
# menulis output/entry.txt lalu memverifikasi byte-for-byte
# hormati MAKEFUN_OUTPUT_DIR bila diset
```


## Bukti

Lihat `BUKTI-SUBMIT.md` untuk hasil tes lokal (2x byte-identical + simulasi grader).
