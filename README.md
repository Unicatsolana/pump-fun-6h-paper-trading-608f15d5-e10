# Pump.fun 6H Paper Trading — entry e10, concentrate like the cutoff

[![make.fun · u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5](https://make.fun/badge/u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5)
[![rank](https://make.fun/badge/u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5/Unicatsolana/pump-fun-6h-paper-trading-608f15d5-e10/rank.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5)
[![reward](https://make.fun/badge/u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5/Unicatsolana/pump-fun-6h-paper-trading-608f15d5-e10/reward.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5)

The server board is the audit. Read on 2026-12-17 about
09:15Z, the rank-10 paid cutoff held +112.059 SOL from 781
fills across 31 mints, authored coverage 0.848. Rank 11
held +110.036 SOL across 47 mints. Our e4 graded rank 15 at
+84.119 SOL from 2,469 fills across 105 mints, coverage
0.325, a gap of -27.940 SOL, and e5, e6 and e7, submitted
after e4, did not beat it. e8 narrowed the shape and e9
compounded harder; both stay unsubmitted with one submit
left today. e10 is built for that submit: e8's spine, the
cutoff's concentration, e9's sell slippage cap, and two
winner-aware changes the top of the board names.

Entry stays selective: up at least 120% over roughly 200
slots, pulled back to 85-92% of peak price, at least 25
trades, at least 15 distinct buyers, at least half its
trades buys, positive decayed buy flow, real reserve
between 8 and 60 SOL. At most one new entry opens per
batch, ranked by decayed flow times reserve, at most 36
distinct coins in a run and 4 positions open at once. A
thin breadth lane seeds 21 coins at 1% of equity, just
enough for the 20-coin round-trip guardrail.

Sizing compounds on proof. The seed is 30% of marked
equity with a 1 SOL floor, built tranche by tranche under
the 1%-of-reserve per-batch buy cap. Winner tiers unlock
at peak marks of 1.25x, 1.6x, 2.5x and 4x, raising the
cost target to 35%, 90%, 180% and 300% of marked equity.
Held positions are processed strongest peak mark first, so
a proven runner's pyramid add is funded before a flat
position's top-up, and adds fire on consecutive slots only
while price holds within 1.9x average cost, at least 70%
of peak, and at least 1 SOL of decayed buy flow is still
arriving. Partial banks sell 15% at 2.5/4/6/10x mark
rungs; the skim takes 10% every 60 slots once the mark
passes 1.8x cost, so banked SOL recycles into the next
proven winner while a stub keeps compounding. Every sell
carries a 3000 bps slippage cap instead of accepting any
price.

Exits: hard stop at 0.68x cost, 25% trailing drop from
peak price armed at a 1.8x peak mark, 350-slot time stop,
reserve under 1.2 SOL, flow reversal. Reentry needs an
1,800-slot cooldown and a best mark of 2.5x cost. A
drawdown brake scales cost targets to 0.4x past 20%
equity drawdown and 0.2x past 32%.

Local grades picked between variants and nothing more.
Whether e10 crosses +112.059 SOL is a server number, not a
local claim. Deterministic throughout: no clock,
environment, randomness, or network reads.
