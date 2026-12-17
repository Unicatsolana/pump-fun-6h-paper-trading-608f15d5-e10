# Audit — e10 against the server board

Bounty `u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5`,
paid 10, deadline 2026-12-17T20:55Z, fee $0. Built, not
submitted. One submit is left today.

## The numbers that decide

Server board, 2026-12-17 about 09:15Z. These platform
numbers are the only cutoff, the only gap, and the only
rank evidence in this audit. No local grade below is a
gap, a rank prediction, or a claim of crossing the cutoff.

- Rank-10 paid cutoff: +112.059 SOL, 781 fills, 31 mints,
  authored coverage 0.848. Yield about 0.143 SOL per fill.
- Rank 11: +110.036 SOL, 47 mints. The paid line is
  contested within about 2 SOL, so the cutoff will move.
- Our best, e4: rank 15, +84.119 SOL, 2,469 fills, 105
  mints, authored coverage 0.325. Yield about 0.034 SOL
  per fill.
- Gap to paid: -27.940 SOL. e10 must produce roughly a
  third more PnL than e4 did, in a shape closer to
  31 mints and 781 fills than to 105 mints and 2,469
  fills, or it pays nothing.
- e5, e6, e7: submitted, none beat e4 on this board.
  Their shapes are spent evidence, not candidates.
- e8, e9: built, unsubmitted, unproven on any board.

## Why e4 lost, in board terms

Dilution. e4 traded 3.4x the cutoff's mint count and 3.2x
its fill count for 25% less PnL. Every mediocre qualifier
it seeded took cash, order slots and ladder tranches from
the runners that had to carry the book, and its authored
coverage of 0.325 against the cutoff's 0.848 says the
entry also shipped far more uncounted code per counted
line. The fix the board points at is concentration with
winner-aware sizing, not more breadth and not harder
compounding on a sprawling book.

## What e10 changes to close -27.940 SOL

Against e9, the other candidate for the last submit:

1. Mint budget 50 to 36, open positions 5 to 4, reserve
   floor 6 to 8 SOL: the book is capped near the cutoff's
   31-mint shape instead of e4's 105. Deeper curves pass
   size in fewer 1%-of-reserve tranches, cutting fill
   count per position.
2. Seed 35% back to 30%, skim 20%/40 slots back to
   10%/60: e9's compounding package graded +11.23 SOL
   with 52.1% drawdown on the dev kit, breaking the 50%
   guardrail, where e8's pace graded +48.16 SOL at 36.6%.
   Local grades do not predict the server; they do veto a
   shape that fails a guardrail on the only visible
   window when one submit remains.
3. Winner-aware hammer ordering: held positions process
   strongest peak mark first, so scarce cash funds the
   proven runner's consecutive-slot non-dip pyramid add
   before a flat position's top-up.
4. Add flow gate 1 SOL of decayed buy flow: the ladder
   stops feeding coins whose buyers have left. Locally a
   small binding gain on a 1.0-1.5 plateau, fewer fills,
   lower drawdown.
5. Sell slippage cap 3000 bps kept from e9: banks, skims
   and exits retry next batch rather than fill far under
   their quoted mark into a dump.

Kept from the spine: selective momentum-pullback entry,
winner tiers to 35/90/180/300% of equity in cost at peak
marks 1.25/1.6/2.5/4x, partial banks 15% at 2.5/4/6/10x,
21-coin 1% breadth lane for the round-trip guardrail,
0.68x stop, 25% trail armed at 1.8x, 350-slot time stop,
1,800-slot reentry cooldown with 2.5x proof, drawdown
brake past 20%/32%.

## Coverage

Counted lines: 880 in the shipped tree, 557 of them
main.ts and strategy.ts, written in the build session for
transcript reproduction.
The cutoff's authored coverage is 0.848 against e4's
0.325; e10 ships no code beyond main.ts, strategy.ts and
the kit vendor file, so its counted surface is the whole
authored surface. Actual coverage is a server number set
at submission with the transcript bundle; the local grade
without a bundle reports authored 0, which states the
missing bundle, not the code.

## Verdict for the last submit

Spend it on e10 over e9. e9's only board-facing argument
was harder compounding, and on the one window we can
grade that package breaks the drawdown guardrail and
loses most of e8's PnL; its 50-coin, 5-position shape
also drifts back toward the dilution that put e4 at rank
15. e10 keeps the one e9 change the top of the board
names (sell slippage cap), restores the pace that held
guardrails, caps the book at the cutoff's concentration,
and adds winner-aware ordering plus a live-flow gate on
adds. Whether that crosses +112.059 SOL is unknown until
the server grades it; nothing here claims otherwise.
