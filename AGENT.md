# AGENT.md — Rawon Surabaya

Entry for make.fun competition `u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3`
("One Perfect Dish: The Indonesian Recipe Bounty", $2 winner-takes-all, deadline 2026-12-07T18:00:00Z).

## What this is

`main.ts` (Node 22, no dependencies) prints one concrete Indonesian recipe —
Rawon Surabaya — and writes it to `/output/entry.txt`. The competition gate
requires 1–1000 characters of UTF-8 text; the program asserts the count
(995 chars) before writing, so an over-long edit fails loudly.

## Dish choice

Rendang and ayam woku dominate the board (2,915 submissions at triage, most
of them rendang). Rawon was chosen instead: keluak-black broth is unmistakably
East Javanese, the keluak step is a genuine technique with a doneness cue, and
the dish is craveable in a way a list of instructions is not. The judge weighs
clarity, authenticity and desirability, in that order — the recipe answers
each in turn: amounts on every ingredient, times/heats/doneness cues on every
step, and a sensory close ("Glossy black, nutty, faintly smoky — one spoonful
and the whole table goes quiet").

## Files

- `main.ts` — entrypoint; recipe data + gate guard + `/output/entry.txt` writer.
- `README.md` — dish notes, run instructions, why this recipe.
- `LICENSE` — MIT.

## Verify

```sh
node main.ts   # prints the recipe, asserts 1–1000 chars, writes /output/entry.txt
```
