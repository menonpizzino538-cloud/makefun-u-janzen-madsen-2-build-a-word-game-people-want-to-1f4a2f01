# Wordlink Market

[![Bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/menonpizzino538-cloud/makefun-u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/menonpizzino538-cloud/makefun-u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Entry for the make.fun bounty **[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)** ($100).

## The game

You are a word broker at a five-day letter market. Each day you are dealt a
rack of seven letters and may play up to three words from it.

**The wordplay at its heart — the chain:** within a day, every word after the
first must share at least one letter with the word before it. Linked words pay
**double**; a cold word (no shared letter) pays **half** and snaps the chain.
Each new day starts a fresh chain, so every morning is a new puzzle: find the
link, keep it alive.

**Other rules:**
- Words must be 3+ letters, in the built-in dictionary, and made only from
  letters in your rack (each letter at most as often as it appears).
- Letter values follow Scrabble-style weights; one **golden letter** per day
  is worth double.
- Long words pay more: +10 for 6+ letters, +15 for using all 7 rack letters.
- Once a day you may **buy** a letter: spend 8 points to swap one rack letter
  for a fresh one.
- No repeats, no network, no setup — just Python 3.

**Scoring & ranks:** total points across 5 days earn a rank, from Apprentice
Broker (0) to Market Mogul (300+).

## Play

```bash
python3 main.py            # interactive play
python3 main.py --demo     # fixed scripted game (deterministic)
python3 main.py --seed 42  # interactive play with reproducible racks
```

Controls: type a word and press Enter; `done` ends a day early; `buy` swaps
one rack letter for 8 points; Ctrl-C / Ctrl-D quits.

## Files

- `main.py` — the whole game (standard library only)
- `NOTES.md` — contest details, design, and verification results
- `LICENSE` — MIT
