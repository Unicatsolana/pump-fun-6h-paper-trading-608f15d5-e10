# Test results — e10, Pump.fun 6H Paper Trading (608f15d5)

Bounty `u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5`,
paid 10, fee $0, deadline 2026-12-17T20:55Z. Caps: 10 SOL
capital, max 5 open positions, buy cap 1% of a coin's real
reserve per batch, 16 orders per batch, 2-slot fill latency.
Guardrails: a round trip of at least 0.01 SOL on at least 20
coins, max drawdown at most 50%, net PnL above zero for a
prize.

Status: built, not submitted. No GitHub repository was
created in this build. One submit is left today; the parent
chooses between e9 and e10.

## Audit against the server board

These are platform numbers from the board read on
2026-12-17 about 09:15Z. They are the only gap and the only
cutoff in this file. Nothing local below predicts a server
rank.

- Rank-10 paid cutoff: +112.059 SOL, 781 fills, 31 mints,
  authored coverage 0.848.
- Rank 11: +110.036 SOL, 47 mints.
- Our e4: rank 15, +84.119 SOL, 2,469 fills, 105 mints,
  authored coverage 0.325.
- Gap e10 has to close: -27.940 SOL, roughly 33% more PnL
  than e4 produced, before the cutoff moves again.
- Yield per fill: cutoff 0.143 SOL, e4 0.034 SOL. The
  cutoff traded 70% fewer coins and 68% fewer fills for a
  third more money.
- e5, e6 and e7 are submitted and none beat e4. e8 and e9
  are built and unsubmitted. None of them is evidence.

What e4 got wrong, read off that board: dilution across
105 coins. e10 answers with the cutoff's shape: at most 36
distinct coins, at most 4 positions open, qualified
entries only on curves with at least 8 SOL real reserve so
size passes in fewer tranches, winner-aware hammer
ordering of pyramid adds, an add gate on live buy flow,
partial banks 15% at 2.5/4/6/10x mark rungs, skim 10%
every 60 slots, sell slippage capped at 3000 bps, reentry
after 1,800 slots only into a coin that once marked 2.5x
cost.

## Local variant table (iteration tool only)

Dev-window grades from `grade-local --driver process
--worktree` on kit
`makefun-kit-pump-dec17/u-tidy-panda-57-1115-pump-fun-6h-paper-trading-608f15d5-kit`,
run while building e10. They chose between variants. They
are not a gap, not a rank prediction, and not evidence
about the server cutoff.

| Variant | Dev PnL SOL | DD% | fills/mints | ex-top3 | guardrails |
|---|---|---|---|---|---|
| e9 as built (seed 35%, skim 20%/40, budget 50, open 5, reserve floor 6, sell cap 3000) | +11.233 | 52.1 | 621/34 | +0.12 | NOT met (drawdown) |
| e8 incumbent (seed 30%, skim 10%/60, budget 44, open 4, reserve floor 8) | +48.163 | 36.6 | 1014/34 | +20.23 | met |
| e8 + sell cap 3000 bps | +48.163 | 36.6 | 1014/34 | +20.23 | met |
| e8 + mint budget 36 | +48.163 | 36.6 | 1014/34 | +20.23 | met |
| e8 + open positions 3 | +48.163 | 36.6 | 1014/34 | +20.23 | met |
| e8 + skim every 80 slots | +48.163 | 36.6 | 1014/34 | +20.23 | met |
| e8 + bank fraction 12% | +48.163 | 36.6 | 1014/34 | +20.23 | met |
| e8 + hammer ordering (strongest peak mark first) | +48.163 | 36.6 | 1014/34 | +20.23 | met |
| e8 + add cap 2.0x average cost | +42.673 | 36.4 | 933/34 | +15.23 | met |
| e8 + trail drop 22% | +46.574 | 36.6 | 1015/34 | +20.23 | met |
| e8 + add flow gate 0 SOL | +48.312 | 36.5 | 1007/34 | +20.39 | met |
| e8 + add flow gate 0.5 SOL | +48.526 | 36.0 | 976/34 | +20.63 | met |
| e8 + add flow gate 1.0 SOL | +48.608 | 35.8 | 965/34 | +20.70 | met |
| e8 + add flow gate 1.5 SOL | +48.602 | 35.8 | 941/34 | +20.70 | met |
| **e10: budget 36, open 4, reserve floor 8, seed 30%, skim 10%/60, sell cap 3000, hammer ordering, add flow gate 1.0** | **+48.608** | **35.8** | **965/34** | **+20.70** | **met** |

Read the table honestly. The one binding discovery is
negative: e9's harder-compounding package breaks the
drawdown guardrail on the dev window and gives back most
of e8's local PnL, so e10 does not ship it. The add flow
gate is the one binding improvement, and it is small: a
plateau from 1.0 to 1.5 SOL of decayed flow, fewer fills,
slightly lower drawdown. Everything else that ships —
36-coin budget, 4 open positions, hammer ordering, sell
cap — graded identical to e8 because the dev window only
ever enters 34 coins and never makes cash the binding
constraint on adds. Those changes exist for the server
window's 105-mint sprawl and the cutoff's 31-mint shape,
not as dev-proven gains, and this file does not claim
otherwise.

Final local grade of the shipped files: +48.608 SOL,
965 fills over 34 coins, 36 round trips, win rate 0.500,
max drawdown 35.8%, guardrails met, L1 regrade reproduced
byte for byte, action log sha256
c6f3387b627d716b5c5678f6b6495d0b9fd1d6e2c60281027d5adb9009bf72dc.
Counted lines for authored coverage: 880 in the shipped
tree, 557 of them main.ts and strategy.ts, written in the
build session so a
later transcript bundle can reproduce them; the local
grade reports authored 0 without that bundle, which is a
transcript-upload state, not a code state. The verdict
that counts is the next server board read.
