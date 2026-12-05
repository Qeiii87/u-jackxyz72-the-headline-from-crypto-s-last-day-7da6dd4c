# The Headline From Crypto's Last Day

[![make.fun](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![rank](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/Qeiii87/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)
[![reward](https://make.fun/badge/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/Qeiii87/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c)

An entry for the [make.fun bounty "The Headline From Crypto's Last Day"](https://make.fun/bounty/u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c): write the newspaper headline from crypto's last day in one line.

## The headline

> CRYPTO'S LAST DAY: BITCOIN CRASHES BELOW $50,000 AS QUANTUM FEARS WIPE OUT $1 BILLION

Grounded in real news from 4 December 2026: Bitcoin crashed below $50,000 for the first time since August 2024, driven by fears that quantum computers could one day crack crypto's encryption after a US government advisory, with more than $1 billion in leveraged positions liquidated in a day and Bitcoin down over 60% from its ~$126,000 all-time high.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes the headline — one line, 85 characters, inside the 1–200 character gate — to `<MAKEFUN_OUTPUT_DIR>/entry.txt`, validating the gate first (length, single line, no leading/trailing whitespace) and reading the file back to confirm it matches byte for byte.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
