// Pump.fun 6H Paper Trading, entry e10: concentrate like the
// cutoff, compound like e8.
//
// The audit is the server board, read 2026-12-17 about
// 09:15Z. The rank-10 paid cutoff held +112.059 SOL from 781
// fills across 31 mints, authored coverage 0.848; rank 11
// held +110.036 SOL across 47 mints. Our e4 sat at rank 15
// with +84.119 SOL from 2,469 fills across 105 mints,
// coverage 0.325, a gap of -27.940 SOL. e5, e6 and e7 were
// submitted after e4 and none beat it. e8 narrowed the shape
// and e9 compounded harder; both are unsubmitted and one
// submit is left today.
//
// e10 keeps e8's spine — selective momentum-pullback entry,
// winner tiers that lift the cost target as a runner proves
// itself, consecutive-slot non-dip pyramid adds under the
// 1%-of-reserve per-batch buy cap, partial banks at mark
// rungs, a breadth lane sized only for the round-trip
// guardrail — and moves the shape onto the cutoff's: at most
// 36 distinct coins, at most 4 positions open, qualified
// entries only from 8 SOL of real reserve, seed 30% of
// marked equity, skim 10% every 60 slots. From e9 it keeps
// only the sell slippage cap of 3000 bps. New: held
// positions are processed strongest peak mark first so a
// proven runner's add is funded before a flat position's
// top-up, and an add needs at least 1 SOL of decayed buy
// flow still arriving, so the ladder stops feeding coins
// whose buyers have left.
//
// Harness terms: 10 SOL paper capital, at most 5 open
// positions, each buy capped at 1% of a coin's real SOL
// reserve per batch, 16 orders per batch, 2-slot fill
// latency, guardrails of a round trip of at least 0.01 SOL
// on at least 20 coins, max drawdown at most 50%, net PnL
// above zero for a prize.
//
// Every decision in strategy.ts is causal: trades already
// seen, reserves as they stand, marks on positions already
// held. Nothing reads a clock, the environment, a random
// source, or the network, so the same batch sequence always
// produces the same orders, which the replay grader
// requires.
//
// Local dev grades only chose between variants. They are not
// a gap, not a rank prediction, and not evidence about the
// server cutoff; whether e10 crosses +112.059 SOL is a
// server number. The variant table is in TEST_RESULTS.md,
// the board audit in AUDIT.md.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

// Wiring only: every trading decision lives in strategy.ts.
await runBot({ onBatch: createStrategy(DEFAULT_PARAMS) });
