# PROMPT RUNNER — one prompt, one game

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/davidfrancis-bit/makefun-one-prompt-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/davidfrancis-bit/makefun-one-prompt-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

A tiny browser game built by an AI agent from **exactly one prompt**.
No follow-ups, no hand edits. See [`PROMPT.md`](PROMPT.md) for the prompt.

**The game:** a robot courier dashes along a neon track, catches glowing
prompt tokens, dodges red glitch bugs, grabs golden deploy tokens (+50),
builds combos that multiply points, and climbs levels that get faster.
Three lives, a shield pickup, a big game-over screen, WebAudio sound
effects, and an autopilot demo mode (`?demo=1`).

**Bounty:** [The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800) on make.fun.
Play it yourself with code `makefun-saffron-yam-jacket`, or
[build your own game at make.fun](https://make.fun/r/0fca7qpq).

## Run it

```bash
# Just open the file — no build step, no dependencies, no network.
open index.html
# or serve it:
python3 -m http.server
# then open http://localhost:8000/index.html
```

Controls: **arrow keys / A D** or **mouse** to move, **Space** to start /
retry, **P** to pause, **M** to mute. Add `?demo=1` to the URL to watch
the autopilot play itself, `?seed=N` for a deterministic run.

## How it was built

1. One prompt given to the agent (see `PROMPT.md`).
2. The agent wrote `index.html` — the whole game in a single file.
3. The agent tested it headlessly: a 40-second autopilot run scored
   **580 points, level 2, best combo 13**; the 15 seconds in the video
   scored **240**.
4. `main.ts` (Node 22+, standard library only) validates `POST.json`
   and copies the deliverables to the output directory.

## License

MIT — see [LICENSE](LICENSE).
