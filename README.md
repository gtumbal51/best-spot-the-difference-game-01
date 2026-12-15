# Twin Lanterns — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gtumbal51/best-spot-the-difference-game-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gtumbal51/best-spot-the-difference-game-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Two near-identical pictures sit side by side — but the twin on the right
quietly changed seven things. Click a difference in either picture to ring
it on both, and clear the scene before the clock eats your score.

Three hand-drawn scenes, all original canvas art:

1. **Pasar Malam** — a night market with a ferris wheel, lanterns and a cat.
2. **Pantai Pagi** — a morning beach with a sailboat, umbrella and a crab.
3. **Taman Kota** — a city garden with a clock tower, fountain and a dog.

Features: remaining-difference counter, found markers with check badges,
timer, score, miss ripples, pulsing hints (H, costs points), keyboard
reticle (arrows + Enter, Tab switches picture), scene select (1/2/3),
procedural WebAudio chimes (M to mute), and a clear banner with your stats.

## Play

Open `game/index.html` in a desktop browser, or serve it:

```sh
node serve.ts   # then open http://localhost:8080
```

No network requests, no libraries — plain static files under `game/`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

Entered in the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
MIT licensed.
