# spot-the-difference-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/omelet25/spot-the-difference-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/omelet25/spot-the-difference-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Lantern Lane is a spot-the-difference game with six hand-drawn-by-code scenes — a dusk lane, a harbor morning, a greenhouse, a night market, an alpine station and an orrery observatory. Each twin picture hides 10–13 differences (68 in all): colours, counts, letters, numbers, shapes and things that quietly vanish. Click either picture to circle a find, build combos, spend hints wisely, and beat the shrinking time bar as scenes get harder.

## Run it

```sh
python3 -m http.server 8080 --directory game
```

Then open the local address the server prints in a desktop browser. The game is static files only: no build step, no network requests, no libraries. Keyboard play works too — arrow keys or WASD move the ring, Space marks a spot, Tab switches picture, H asks for a hint and P pauses.

To reproduce the hand-in output (game, screenshots and dossier) with Node 22:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
