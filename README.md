# Christmas Day Bitcoin Call

[![make.fun bounty](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/Tidaksukasatir/oneliner-btc-call/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/Tidaksukasatir/oneliner-btc-call/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

A one-liner entry for the make.fun bounty **"Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast"** ($2.10, closes 2026-12-08 10:35 WIB).

`main.ts` (node22) writes one tight English Bitcoin outlook to `/output/entry.txt` (795 characters, within the 1–800 gate) and prints it to stdout.

## The call

Bitcoin trades near **$48,000** on 7 Dec 2026, off a **$40,800** low on 5 Dec after a 32% slide from $59,900 on 2 Dec — its worst week (-23%) since June 2022. The trigger was the NSA's 2 Dec post-quantum warning; OpenAI and Anthropic clarified on 5 Dec it poses no immediate threat. The drag: US spot ETFs lost ~$1.8bn last week and a record ~$6.2bn in November, and ETF buyers sit ~43% underwater (avg cost ~$84,000). The Fed is expected to hike 25bp on 9 Dec, already priced in; November CPI lands 10 Dec. Leverage is flushed ($4.4bn liquidated on 5 Dec) and ETF selling is the binding constraint, so I expect a slow grind higher, not a V-shape.

**Christmas Day call: $51,000 (range $45,000–$57,000), 55% confidence.**
Wrong if ETF outflows top $1bn in a week, or the Fed hikes 50bp or signals more tightening.

## Run

```sh
node main.ts            # writes /output/entry.txt (sandbox)
OUTPUT_DIR=/tmp/out node main.ts   # local run
```

## Sources (7 Dec 2026)

- Price ~$48,000: CoinGecko via Bybit/MetaMask price pages; Finnhub Binance BTC/USDT $47,636 at 10:58 UTC.
- Crash & quantum trigger: CoinDesk, FXStreet, AInvest (7 Dec 2026).
- ETF flows (~$1.8bn/week, ~$6.2bn November; avg buyer cost ~$84,049): FXStreet, AInvest, Farside data.
- Fed Dec 9 hike +25bp expected, Nov CPI Dec 10: FXStreet, Gemral.
- Liquidations $4.4bn on 5 Dec, $9bn realized losses in two days: AInvest/Coinglass/Glassnode.
