# Gintillion

A pixel-art cocktail trivia game. Name the rarest answer you can in 25 seconds, and your drink slides further down a 700-foot bar.

Inspired by [Krillion](https://krillion.io/), with a look inspired by [Roadle](https://roadle.app/). Not affiliated with either.

## Run it

It is a static page with no build step. Serve the folder and open it:

    python3 -m http.server 8000

## Files

- `index.html`: screens, rules, timer and scoring
- `data.js`: prompts and answer lists. Tiers run from common to rare; `Name=alias=alias` lists accepted spellings
- `scene.js`: the pixel-art bar
- `check.mjs`: run `node check.mjs data.js` after editing answers to find duplicates

Adding, removing or reordering prompts changes the daily menus.
