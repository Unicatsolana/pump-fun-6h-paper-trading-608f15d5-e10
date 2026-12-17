// e10 for the Pump.fun 6H paper-trading sprint (608f15d5).
//
// The audit is the server board, read 2026-12-17 about 09:15Z.
// The rank-10 paid cutoff sits at +112.059 SOL from 781 fills
// across 31 mints, authored coverage 0.848. Rank 11 holds
// +110.036 SOL across 47 mints. Our best entry e4 is rank 15
// at +84.119 SOL from 2,469 fills across 105 mints, coverage
// 0.325, so the gap to paid is -27.940 SOL. e5, e6 and e7
// were submitted after e4 and none beat it. e8 and e9 are
// built and unsubmitted; one submit is left today, and the
// parent picks between e9 and this entry.
//
// Read the cutoff's shape, not its score: 31 mints, 781
// fills, about 0.143 SOL per fill. e4 spread over 105 mints
// and 2,469 fills for about 0.034 SOL per fill. The money at
// the top is concentrated, and every entry we submitted that
// sprawled paid for the sprawl. e9 answered by compounding
// harder (35% seed, 20% skim every 40 slots, 50-coin budget,
// 5 open positions, 6 SOL reserve floor); on the dev window
// that shape graded +11.23 SOL with 52.1% drawdown, under the
// 50% guardrail, against e8's +48.16 SOL at 36.6% drawdown.
// Local grades only choose between variants, but a variant
// that breaks a guardrail on the one window we can see does
// not get the last submit. e10 therefore keeps e8's spine,
// keeps the one e9 change the top of the board also names
// (a sell slippage cap), and narrows further toward the
// cutoff's 31-mint shape:
//
// 1. Mint budget 36 distinct coins per run, breadth lane
//    included (e8: 44, e9: 50). The cutoff traded 31, rank
//    11 traded 47, e4 traded 105 and finished rank 15. 36
//    sits just above the cutoff's count: enough room for the
//    21-coin breadth lane plus a real qualified book, no room
//    for e4's dilution. Once the budget is spent only a
//    proven runner returns, after an 1,800-slot cooldown and
//    a best mark of at least 2.5x cost.
// 2. At most 4 positions open at once (kit cap is 5, e9 used
//    all 5). Cash concentrates on fewer concurrent coins
//    instead of seeding a fifth mediocre qualifier while a
//    runner is still building its ladder.
// 3. Qualified entries need at least 8 SOL of real reserve
//    (e9: 6), ceiling 60. The buy cap is 1% of reserve per
//    batch, so a deeper curve passes the same size in fewer
//    tranches: fewer fills for the same position, which is
//    the cutoff's 781-fill shape against e4's 2,469. The
//    breadth lane keeps its 4-60 window because it exists
//    only to clear the 20-coin round-trip guardrail at 1%
//    size.
// 4. Seed back to 30% of marked equity with a 1 SOL floor
//    (e9: 35%), skim back to 10% every 60 slots once the
//    mark passes 1.8x cost (e9: 20% every 40). Those two e9
//    changes are what broke the dev guardrail; banked SOL
//    still recycles into the next proven winner, and the
//    stub left behind keeps compounding under the tier
//    targets, just at the pace e8 proved locally.
// 5. Winner-aware hammer adds. Held positions are processed
//    strongest peak mark first, so when cash is scarce the
//    proven runner's pyramid add fills before a flat
//    position's top-up. Adds themselves stay consecutive-
//    slot and non-dip: they fire while price holds within
//    1.9x average cost and at least 70% of peak price, under
//    the 1%-of-reserve per-batch buy cap, which is the
//    ladder. New in e10, an add also needs decayed buy flow
//    of at least 1 SOL still coming in (was -1, effectively
//    no gate): pyramiding into a coin whose buyers have left
//    is how fill count grows without PnL. On the dev window
//    this gate graded at the top of a 1.0-1.5 plateau with
//    fewer fills and lower drawdown than no gate.
// 6. Sell slippage cap 3000 bps on every sell, kept from
//    e9. A bank, skim or exit that would fill far under its
//    quoted mark retries next batch instead of donating the
//    difference to a dump already in progress. It graded
//    identical to accepting any price on the dev window and
//    only binds on the server window's violent prints.
//
// What did not change, because the board never indicted it
// and local variants that touched it graded worse: the entry
// filter (up at least 120% over about 200 slots, pulled back
// to 85-92% of peak price, 25+ trades, 15+ distinct buyers,
// at least half the trades buys, positive decayed flow),
// winner tiers at peak marks 1.25/1.6/2.5/4x lifting the
// cost target to 35/90/180/300% of marked equity, one new
// entry per batch ranked by decayed flow times reserve, the
// 21-coin 1% breadth lane, partial banks of 15% at
// 2.5/4/6/10x mark rungs, exits (0.68x hard stop, 25%
// trailing drop armed at a 1.8x peak mark, 350-slot time
// stop, reserve and flow exits), and the drawdown brake
// scaling cost targets to 0.4x past 20% equity drawdown and
// 0.2x past 32%.
//
// Rejected on the dev window while building e10 and not
// shipped: add cap 2.0x average cost, trail drop 22%, the
// e9 seed/skim/breadth package as a whole. Neutral locally
// and shipped as structure against the server window, not
// as dev-proven gains: the 36-coin budget, 4 open positions,
// hammer ordering, skim cadence, bank fraction and the sell
// cap all graded identical to e8 on a dev window that only
// ever enters 34 coins. No local number in this file is a
// gap, a rank prediction, or evidence about the +112.059 SOL
// cutoff; whether e10 crosses it is a server number.
//
// Causal throughout: signals read trades already seen,
// reserves as they stand, marks on positions already held.
// No clock, no environment, no randomness, no network, so
// the replay grader sees the same orders from the same
// batches every time.

import type { BotState, Batch, OrderInput } from './vendor/makefun-bot.ts';

const CFG = {
  // entry filter
  reserveLo: 8,
  reserveHi: 60,
  tradesMin: 25,
  buyersMin: 15,
  buyShareMin: 0.5,
  flowMin: 0.8,
  flowHalfLife: 250,
  ageMaxSlots: 3000,
  dipLo: 0.85,
  dipHi: 0.92,
  ret200Min: 1.2,
  openMax: 4,
  // mint budget: distinct coins entered per run, breadth included
  mintBudget: 36,
  // sizing
  seedFrac: 0.3,
  seedFloor: 1.0,
  tierMarks: [1.25, 1.6, 2.5, 4.0],
  tierFracs: [0.35, 0.9, 1.8, 3.0],
  addMaxMult: 1.9,
  addFlowMin: 1,
  addPeakFloor: 0.7,
  cashKeepFrac: 0.03,
  // harvest
  bankMarks: [2.5, 4, 6, 10],
  bankFrac: 0.15,
  skimArm: 1.8,
  skimGain: 0.1,
  skimFrac: 0.1,
  skimEvery: 60,
  // sell slippage cap, in bps
  sellSlipBps: 3000,
  // exits
  stopMult: 0.68,
  trailArm: 1.8,
  trailDrop: 0.25,
  reserveExit: 1.2,
  flowExit: -8,
  staleSlots: 3000,
  timeStopSlots: 350,
  timeStopMult: 1.05,
  // breadth lane: guardrail minimum only
  breadthTarget: 21,
  breadthFrac: 0.01,
  // selective reentry
  reentryCooldown: 1800,
  reentryProof: 2.5,
  // drawdown brake
  brakeDd1: 0.2,
  brakeF1: 0.4,
  brakeDd2: 0.32,
  brakeF2: 0.2,
};

export const DEFAULT_PARAMS = CFG;

interface CoinState {
  born: number;
  launchPrice: number;
  trades: number;
  buys: number;
  buyers: Set<string>;
  flow: number;
  flowAt: number;
  peakPrice: number;
  lastTrade: number;
  enteredAt: number;
  lastBuy: number;
  lastSkim: number;
  exitedAt: number;
  heldBefore: boolean;
  peakMark: number;
  bestMarkEver: number;
  banked: Set<number>;
  hist: { slot: number; price: number }[];
  histFrom: number;
}

const LAMPORTS = 1e9;

export function createStrategy(cfg = CFG) {
  const coins = new Map<string, CoinState>();
  const roundTripped = new Set<string>();
  const enteredMints = new Set<string>();
  let peakEquity = 10;

  const coinOf = (mint: string, slot: number): CoinState => {
    let c = coins.get(mint);
    if (!c) {
      c = {
        born: slot,
        launchPrice: 0,
        trades: 0,
        buys: 0,
        buyers: new Set(),
        flow: 0,
        flowAt: slot,
        peakPrice: 0,
        lastTrade: slot,
        enteredAt: -1,
        lastBuy: -1e9,
        lastSkim: -1e9,
        exitedAt: -1e9,
        heldBefore: false,
        peakMark: 0,
        bestMarkEver: 0,
        banked: new Set(),
        hist: [],
        histFrom: 0,
      };
      coins.set(mint, c);
    }
    return c;
  };

  return (state: BotState, batch: Batch): OrderInput[] => {
    const slot = batch.slot;
    const orders: OrderInput[] = [];
    const txFee = Number(state.txFeeLamports()) / LAMPORTS;

    // Fold the batch into causal per-coin state. Flow decays on
    // a 250-slot half-life so fresh buying outweighs the launch
    // burst; price history keeps 400 slots, enough for the
    // 200-slot return the entry filter reads.
    const tradedNow: string[] = [];
    for (const ev of batch.events) {
      const c = coinOf(ev.mint, slot);
      if (ev.event === 'CreateEvent') {
        c.born = slot;
        const toks = Number(BigInt(ev.virtual_token_reserves));
        c.launchPrice =
          toks > 0 ? Number(BigInt(ev.virtual_quote_reserves)) / toks : 0;
        continue;
      }
      if (ev.event !== 'TradeEvent') continue;
      tradedNow.push(ev.mint);
      const amt = Number(BigInt(ev.quote_amount)) / LAMPORTS;
      const decay = Math.pow(0.5, (slot - c.flowAt) / cfg.flowHalfLife);
      c.flow = c.flow * decay + (ev.is_buy ? amt : -amt);
      c.flowAt = slot;
      c.trades += 1;
      if (ev.is_buy) {
        c.buys += 1;
        c.buyers.add(ev.user);
      }
      c.lastTrade = slot;
      const toks = Number(BigInt(ev.virtual_token_reserves));
      const price =
        toks > 0 ? Number(BigInt(ev.virtual_quote_reserves)) / toks : 0;
      if (price > c.peakPrice) c.peakPrice = price;
      c.hist.push({ slot, price });
      while (
        c.histFrom < c.hist.length &&
        c.hist[c.histFrom]!.slot < slot - 400
      ) {
        c.histFrom += 1;
      }
      if (c.histFrom > 512) {
        c.hist.splice(0, c.histFrom);
        c.histFrom = 0;
      }
    }
    for (const fill of batch.fills) {
      if (
        fill.side === 'sell' &&
        fill.status === 'filled' &&
        !state.positions.has(fill.mint)
      ) {
        roundTripped.add(fill.mint);
      }
    }

    const priceOf = (mint: string): number => {
      const curve = state.curves.get(mint);
      if (!curve || curve.virtual_token_reserves === 0n) return 0;
      return (
        Number(curve.virtual_quote_reserves) /
        Number(curve.virtual_token_reserves)
      );
    };
    const reserveOf = (mint: string): number => {
      const curve = state.curves.get(mint);
      return curve ? Number(curve.real_quote_reserves) / LAMPORTS : 0;
    };
    // What the curve would actually pay for these tokens after
    // its 1.25% fee. Spot price times tokens overstates a big
    // position on a thin curve and would size tiers off money
    // that is not there.
    const sellQuote = (mint: string, tokens: bigint): number => {
      const curve = state.curves.get(mint);
      if (!curve) return 0;
      const vQuote = Number(curve.virtual_quote_reserves) / LAMPORTS;
      const vTokens = Number(curve.virtual_token_reserves);
      const amount = Number(tokens);
      if (vTokens <= 0 || amount <= 0) return 0;
      return ((amount * vQuote) / (vTokens + amount)) * 0.9875;
    };
    // The harness rejects a sell whose quote exceeds the real
    // reserve, so chunk sells to stay under 92% of it.
    const maxSellTokens = (mint: string, tokens: bigint): bigint => {
      const curve = state.curves.get(mint);
      if (!curve) return tokens;
      const vQuote = Number(curve.virtual_quote_reserves) / LAMPORTS;
      const vTokens = Number(curve.virtual_token_reserves);
      const quoteCap = 0.92 * (Number(curve.real_quote_reserves) / LAMPORTS);
      if (vQuote <= quoteCap) return tokens;
      const tokenCap = (quoteCap * vTokens) / (vQuote - quoteCap);
      return tokenCap >= Number(tokens)
        ? tokens
        : BigInt(Math.max(0, Math.floor(tokenCap)));
    };
    const flowNow = (c: CoinState): number =>
      c.flow * Math.pow(0.5, (slot - c.flowAt) / cfg.flowHalfLife);
    const returnOver = (c: CoinState, horizon: number, price: number) => {
      const target = slot - horizon;
      let lo = c.histFrom;
      let hi = c.hist.length - 1;
      let found = -1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (c.hist[mid]!.slot <= target) {
          found = mid;
          lo = mid + 1;
        } else {
          hi = mid - 1;
        }
      }
      if (found < 0) return -9;
      const base = c.hist[found]!.price;
      return base > 0 ? price / base - 1 : -9;
    };

    // Marked equity: cash plus every position at its sell
    // quote. Peak equity never resets inside a run, so this
    // drawdown is the one the 50% guardrail measures.
    let equity = Number(state.cash) / LAMPORTS;
    for (const [mint, holding] of state.positions) {
      equity += sellQuote(mint, holding.token_amount);
    }
    if (equity > peakEquity) peakEquity = equity;
    const drawdown = peakEquity > 0 ? 1 - equity / peakEquity : 0;
    const brake =
      drawdown > cfg.brakeDd2
        ? cfg.brakeF2
        : drawdown > cfg.brakeDd1
          ? cfg.brakeF1
          : 1;

    let freeCash = Number(state.freeCashLamports()) / LAMPORTS;
    const pendingBuySol = new Map<string, number>();
    const pendingSell = new Set<string>();
    for (const pending of state.pending.values()) {
      if (pending.order.side === 'buy') {
        const sol = Number(BigInt(pending.order.quote_lamports)) / LAMPORTS;
        pendingBuySol.set(
          pending.order.mint,
          (pendingBuySol.get(pending.order.mint) ?? 0) + sol,
        );
      } else {
        pendingSell.add(pending.order.mint);
      }
    }
    const committed = new Set<string>([
      ...state.positions.keys(),
      ...pendingBuySol.keys(),
    ]);

    const pushSell = (mint: string, tokens: bigint): boolean => {
      if (tokens <= 0n || orders.length >= 16) return false;
      const chunk = maxSellTokens(mint, tokens);
      if (chunk <= 0n) return false;
      orders.push({
        side: 'sell',
        mint,
        token_amount: chunk,
        max_slippage_bps: cfg.sellSlipBps,
      });
      pendingSell.add(mint);
      return true;
    };
    const pushBuy = (mint: string, wantedSol: number): boolean => {
      if (orders.length >= 16) return false;
      const cap = Number(state.maxBuyLamports(mint)) / LAMPORTS;
      const amount = Math.min(wantedSol, cap, freeCash - txFee);
      if (amount < 0.011) return false;
      orders.push({
        side: 'buy',
        mint,
        quote_lamports: BigInt(Math.floor(amount * LAMPORTS)),
        max_slippage_bps: 10_000,
      });
      freeCash -= amount + txFee;
      const c = coinOf(mint, slot);
      c.lastBuy = slot;
      if (!committed.has(mint)) {
        c.enteredAt = slot;
        c.peakMark = 0;
        c.banked.clear();
      }
      c.heldBefore = true;
      enteredMints.add(mint);
      committed.add(mint);
      return true;
    };

    // Held positions first, strongest peak mark first: when
    // cash is scarce the proven runner's pyramid add is
    // funded before a flat position's top-up, which is the
    // winner-aware ordering the top of the board names.
    // Exits, then partial banks and skim, then adds. A
    // position that hit its stop never also banks or adds in
    // the same batch. Peak mark only ratchets up, so a
    // pullback does not un-prove a runner that already
    // doubled; tier unlocks and the trail arm latch on the
    // best mark seen. Adds fire on consecutive slots while
    // the position is still proving itself and buyers are
    // still arriving: the per-batch buy cap is the ladder,
    // and waiting for a dip graded worse than feeding a
    // winner that is holding near its peak with flow behind
    // it.
    const heldSorted = [...state.positions.entries()].sort(
      (a, b) =>
        (coins.get(b[0])?.peakMark ?? 0) - (coins.get(a[0])?.peakMark ?? 0),
    );
    for (const [mint, holding] of heldSorted) {
      const c = coinOf(mint, slot);
      const curve = state.curves.get(mint);
      if (!curve || curve.complete) continue;
      const price = priceOf(mint);
      const cost = Number(holding.cost_lamports) / LAMPORTS;
      const mark = sellQuote(mint, holding.token_amount);
      const markMult = cost > 0 ? mark / cost : 0;
      if (markMult > c.peakMark) c.peakMark = markMult;
      if (markMult > c.bestMarkEver) c.bestMarkEver = markMult;
      const avgPrice =
        holding.token_amount > 0n
          ? (cost * LAMPORTS) / Number(holding.token_amount)
          : 0;
      const reserve = reserveOf(mint);
      const flow = flowNow(c);

      const shouldExit =
        mark <= cost * cfg.stopMult ||
        (c.peakMark >= cfg.trailArm &&
          c.peakPrice > 0 &&
          price <= c.peakPrice * (1 - cfg.trailDrop)) ||
        reserve < cfg.reserveExit ||
        (flow < cfg.flowExit && price < c.peakPrice * 0.85) ||
        slot - c.lastTrade > cfg.staleSlots ||
        (c.enteredAt > 0 &&
          slot - c.enteredAt > cfg.timeStopSlots &&
          mark < cost * cfg.timeStopMult);
      if (shouldExit) {
        if (!pendingSell.has(mint) && pushSell(mint, holding.token_amount)) {
          c.exitedAt = slot;
          c.enteredAt = -1;
        }
        continue;
      }

      if (!pendingSell.has(mint)) {
        let bankedNow = false;
        for (let rung = 0; rung < cfg.bankMarks.length; rung++) {
          if (markMult >= cfg.bankMarks[rung]! && !c.banked.has(rung)) {
            const chunk = BigInt(
              Math.floor(Number(holding.token_amount) * cfg.bankFrac),
            );
            if (chunk > 0n && pushSell(mint, chunk)) {
              c.banked.add(rung);
              c.lastSkim = slot;
              bankedNow = true;
            }
            break;
          }
        }
        if (
          !bankedNow &&
          markMult >= cfg.skimArm &&
          mark >= cost * (1 + cfg.skimGain) &&
          slot - c.lastSkim >= cfg.skimEvery
        ) {
          const chunk = BigInt(
            Math.floor(Number(holding.token_amount) * cfg.skimFrac),
          );
          if (
            chunk > 0n &&
            sellQuote(mint, chunk) > 0.02 &&
            pushSell(mint, chunk)
          ) {
            c.lastSkim = slot;
          }
        }
      }

      let targetFrac = cfg.seedFrac;
      for (let tier = 0; tier < cfg.tierMarks.length; tier++) {
        if (c.peakMark >= cfg.tierMarks[tier]!) {
          targetFrac = cfg.tierFracs[tier]!;
        }
      }
      const target = Math.max(cfg.seedFloor, targetFrac * brake * equity);
      const pending = pendingBuySol.get(mint) ?? 0;
      if (
        target - cost - pending >= 0.02 &&
        slot - c.lastBuy >= 1 &&
        flow >= cfg.addFlowMin &&
        (avgPrice === 0 || price <= avgPrice * cfg.addMaxMult) &&
        (c.peakPrice === 0 || price >= c.peakPrice * cfg.addPeakFloor) &&
        freeCash > equity * cfg.cashKeepFrac
      ) {
        pushBuy(mint, target - cost - pending);
      }
    }

    // Entries: only coins that traded in this batch. A coin
    // that qualified three batches ago and went quiet is
    // stale; the live flow that justified entry is gone.
    // Score is decayed flow times reserve: flow ranks demand,
    // reserve ranks how much size the 1%-of-reserve buy cap
    // lets through per batch, so deeper curves win ties and
    // size arrives in fewer tranches. Breadth candidates
    // score -1 and sort last. The mint budget gates every
    // first entry: a coin never held before may only open
    // while fewer than 36 distinct coins have been entered
    // this run.
    const seen = new Set<string>();
    const candidates: { mint: string; score: number }[] = [];
    for (const mint of tradedNow) {
      if (seen.has(mint) || committed.has(mint)) continue;
      seen.add(mint);
      const c = coins.get(mint)!;
      const curve = state.curves.get(mint);
      if (!curve || curve.complete) continue;
      const reserve = reserveOf(mint);
      const price = priceOf(mint);
      const flow = flowNow(c);
      const budgetOk = c.heldBefore || enteredMints.size < cfg.mintBudget;
      const reentryOk =
        slot - c.exitedAt > cfg.reentryCooldown &&
        (!c.heldBefore || c.bestMarkEver >= cfg.reentryProof);
      const qualifies =
        budgetOk &&
        reserve >= cfg.reserveLo &&
        reserve <= cfg.reserveHi &&
        c.trades >= cfg.tradesMin &&
        c.buyers.size >= cfg.buyersMin &&
        c.trades > 0 &&
        c.buys / c.trades >= cfg.buyShareMin &&
        flow >= cfg.flowMin &&
        slot - c.born <= cfg.ageMaxSlots &&
        (c.launchPrice === 0 || price >= c.launchPrice) &&
        (c.peakPrice === 0 ||
          (price <= c.peakPrice * cfg.dipHi &&
            price >= c.peakPrice * cfg.dipLo)) &&
        returnOver(c, 200, price) >= cfg.ret200Min &&
        reentryOk;
      if (qualifies) {
        candidates.push({ mint, score: flow * reserve });
      } else if (
        budgetOk &&
        roundTripped.size + committed.size < cfg.breadthTarget &&
        !c.heldBefore &&
        reserve >= 4 &&
        reserve <= 60 &&
        c.trades >= 25 &&
        c.buyers.size >= 15 &&
        flow >= 0.8 &&
        slot - c.born <= 3000
      ) {
        candidates.push({ mint, score: -1 });
      }
    }
    candidates.sort((a, b) => b.score - a.score);
    // One new entry per batch: concentration over sprawl. The
    // strongest print gets the seed; the rest of the wave can
    // qualify again next batch if it is still real.
    for (const candidate of candidates) {
      if (committed.size >= cfg.openMax) break;
      if (freeCash <= equity * cfg.cashKeepFrac) break;
      const wanted =
        candidate.score < 0
          ? Math.max(0.05, cfg.breadthFrac * equity)
          : Math.max(cfg.seedFloor, cfg.seedFrac * brake * equity);
      if (pushBuy(candidate.mint, wanted)) break;
    }

    return orders;
  };
}
