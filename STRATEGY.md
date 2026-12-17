# Strategy notes — Pump.fun 6H Paper Trading, e10

Bounty `u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5`,
paid 10, deadline 2026-12-17T20:55Z, fee $0. Built, not
submitted. One submit is left today; this file and AUDIT.md
state which entry should spend it and why.

## The board this entry has to beat

Server board, 2026-12-17 about 09:15Z: rank-10 paid cutoff
+112.059 SOL, 781 fills, 31 mints, authored coverage
0.848. Rank 11: +110.036 SOL, 47 mints. Our e4: rank 15,
+84.119 SOL, 2,469 fills, 105 mints, coverage 0.325. Gap
to paid: -27.940 SOL, about 33% more PnL than e4 produced,
before the cutoff moves again. Yield per fill: cutoff
0.143 SOL, e4 0.034 SOL. The cutoff traded 70% fewer coins
and 68% fewer fills for a third more money. e5, e6 and e7
are submitted and none beat e4, so the shapes they tried
did not close that gap. Rank 15 pays nothing; e10 does not
protect a median outcome.

The top of the board names its own techniques:
consecutive-slot non-dip pyramid adds, winner-aware
pyramiding, an annealed ladder split-add with a sell
slippage cap, multi-book momentum hammer adds with partial
banks. e10 takes the parts of that list that survive
contact with our own evaluator: non-dip consecutive adds
(already the spine), winner-aware ordering of adds, a
flow gate on adds, partial banks, and the sell slippage
cap. A split-add at 60% of the remaining gap was tested
during e9 and graded worse; the 1%-of-reserve buy cap
already tranches every add, so e10 does not stack a second
splitter on it.

## What e10 changes from e9

- Mint budget 50 to 36 distinct coins, open positions 5
  to 4, qualified-entry reserve floor 6 to 8 SOL. The
  cutoff's shape is 31 mints and 781 fills; e9's budget
  allowed e4's dilution back in through the side door. 36
  sits just above the cutoff's count with room for the
  21-coin breadth lane plus a real qualified book.
- Seed 35% back to 30% of marked equity, skim 20% every
  40 slots back to 10% every 60. Graded on the same dev
  kit while building e10, e9 produced +11.23 SOL with
  52.1% max drawdown — under the 50% guardrail — against
  e8's +48.16 SOL at 36.6%. Local numbers do not predict
  the server, but an entry that breaks a guardrail on the
  one visible window does not get the last submit.
- Winner-aware hammer ordering, new: held positions are
  processed strongest peak mark first, so scarce cash
  funds the proven runner's pyramid add before a flat
  position's top-up. Neutral on the dev window, where cash
  is rarely the binding constraint when adds fire; it binds
  on a server window where several positions compete.
- Add flow gate, new: a pyramid add needs at least 1 SOL
  of decayed buy flow still arriving (e8/e9: -1, no gate).
  Pyramiding into a coin whose buyers have left grows fill
  count without PnL. Locally this graded at the top of a
  1.0-1.5 plateau with fewer fills and lower drawdown;
  1.0 ships as the plateau's middle, not its edge.
- Sell slippage cap 3000 bps kept from e9 on every sell.
  A bank, skim or exit that would fill far under its
  quoted mark retries next batch instead of donating the
  difference to a dump in progress.

Unchanged from the e8/e9 spine: the entry filter (up 120%
over about 200 slots, 8-15% pullback, 25+ trades, 15+
buyers, half the trades buys, positive decayed flow),
winner tiers at 1.25/1.6/2.5/4.0x peak mark reaching
35/90/180/300% of equity in cost, adds on consecutive
slots only within 1.9x average cost and at least 70% of
peak price, one new entry per batch ranked by decayed flow
times reserve, breadth lane 21 coins at 1%, partial banks
15% at 2.5/4/6/10x, hard stop 0.68x, 25% trail armed at
1.8x peak mark, 350-slot time stop, reserve and flow
exits, reentry after 1,800 slots only into a coin that
once marked 2.5x cost, drawdown brake 0.4x/0.2x past
20%/32%.

Variants graded worse locally while building e10 and
rejected: add cap 2.0x average cost, trail drop 22%.
Variants graded identical to e8 locally and shipped or
kept as server-window structure only: 36-coin budget, 4
open positions, hammer ordering, skim cadence 80, bank
fraction 12%, sell cap 3000 bps. Full table in
TEST_RESULTS.md.

## Local iteration, stated as local

Variants were graded on the kit dev window only to choose
between them. No local number is a gap, a rank prediction,
or a claim on the cutoff; the board numbers above are the
audit. The dev window only ever enters 34 coins, so the
concentration changes that matter against a 31-mint cutoff
cannot prove themselves there — they ship because the
board's shape demands them and they did not damage the
local grade, and this file claims nothing more.

## Risk, stated plainly

A 36-coin budget can lock out a late runner once the
breadth lane and early qualifiers spend it; reentry only
rescues coins that already proved a 2.5x mark. Four open
positions can leave cash idle while a fifth qualifier runs
without us. The add flow gate can starve a runner whose
flow prints in bursts between batches. The 3000 bps sell
cap can delay an exit into a falling curve, batch by
batch. Those trades are the point: e4's 105-coin sprawl
proved rank 15, e5-e7 did not beat it, and e9's harder
compounding broke a guardrail on the dev window. e10 bets
the last submit on the cutoff's own shape.
