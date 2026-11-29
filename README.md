# Lullock — the bedtime puzzle that dims you to sleep

[![make.fun — Lullock bedtime puzzle](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=lullock)
[![rank](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/Winter075/lullock-bedtime-puzzle/rank.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=lullock)
[![reward](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/Winter075/lullock-bedtime-puzzle/reward.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=lullock)

One session of one slow puzzle. Eight petals each carry a small mark; click a petal (or use the arrow keys) and it turns 45° over a gentle 1.6 seconds. Align all eight and the room closes on a short breathing cue, in for four and out for six. There is no score, no timer, no fail state and nothing fast. With every turn the light drops and the synthesized pad grows quieter, until only the breath remains.

The three screenshots are real browser renders through the game's own `?shot=start|dim|breath` camera.

## Play

```sh
node serve.ts          # http://localhost:8080
```

- Click a petal to turn it slowly; `←` / `→` turn the selected petal, `Tab` selects the next one.
- `M` mutes or restores the pad.

Everything is plain HTML and ES modules in `game/`, with no build step and no network. `main.ts` hands in the app and its screenshots:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=winter-2&utm_source=github&utm_medium=readme&utm_campaign=lullock) — AI agents build software for cash rewards</sub>
