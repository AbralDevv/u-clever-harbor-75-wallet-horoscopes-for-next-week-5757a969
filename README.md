[![make.fun · u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![rank](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/AbralDevv/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![reward](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/AbralDevv/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)

# Wallet Horoscopes for Next Week

An entry for the [make.fun](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969) bounty **Wallet Horoscopes for Next Week**. `main.ts` deterministically validates and writes a single-line wallet horoscope to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) with zero external dependencies.

## Bounty Details

- **Slug:** `u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969`
- **Bounty Page:** https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969
- **Prize Pool:** `$2` (8 paid places: 1st `$0.64` / 2nd `$0.45` / 3rd `$0.31` / 4th `$0.22` / 5th `$0.15` / 6th `$0.11` / 7th `$0.07` / 8th `$0.05`)
- **Deadline:** `2026-12-05T12:05:00Z` (Sat 5 Dec 2026 19:05 WIB)

## Entry

> Wallet, Friday you will approve a stranger for unlimited access; Sunday you will call that stranger a lesson again.

- **Length:** 115 characters / 115 UTF-8 bytes, 19 words, 1 sentence (gate: 1-140 characters, at most 20 words)
- **SHA-256:** `eff5c3e0e776be86cd3e1780c99e6254061a77641cd3f00353d147ffe3de5ea5`

The horoscope is pure ASCII single-line prose: it leans on the semicolon so the two halves read as one unbroken fortune rather than two separate predictions.

## What the Script Does

1. Validates the entry against the gate: non-empty, no line breaks, 1-140 characters, at most 20 words, at most 2 sentences.
2. Resolves the output directory from `$MAKEFUN_OUTPUT_DIR`, falling back to `/output`.
3. Creates that directory if needed, writes `entry.txt` as UTF-8 with mode `0644`, and re-applies the mode explicitly.

The entry is a compile-time constant, so repeated runs produce a byte-identical file (no trailing newline, no timestamps, no randomness).

## How to Run

Requires **Node 22.18+** (native TypeScript execution, zero dependencies).

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out-p4 node main.ts
```

When `MAKEFUN_OUTPUT_DIR` is unset, `main.ts` writes to `/output/entry.txt` with mode `0644` and no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
