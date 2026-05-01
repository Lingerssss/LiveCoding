# phaseveil — Progress & Notes

## What this is

`phaseveil` is a small lab project under `JesseLab` for exploring **live coding music** with a future path toward **Strudel + Hydra** in one window and optional **MIDI (e.g. KeyLab Essential 49)**. The first milestone was **tooling spikes**; the second was **story-driven Strudel demos** for a wedding-style solo performance slot.

## Done

- **Tech spike kit (local)**
  - Strudel / Hydra launch helpers and a blocked Sonic Pi check (Sonic Pi not installed on the machine used for spikes).
  - Shared cue definitions and trial result JSON scaffolding under `trial-results/`.
- **Strudel performance presets**
  - `presets/strudel/intro-groove.js` and `layer-build.js` — richer grooves for rehearsal.
- **Story demo matrix (Strudel only)**
  - Six narrative demos in `presets/strudel/demos/`:
    - `warm-a` / `warm-b`
    - `minimal-a` / `minimal-b`
    - `cinematic-a` / `cinematic-b`
  - Each uses a **three-act** shape: training camp together → pandemic distance (`A` = sparse, `B` = tense) → reunion.
  - **Iteration:** first pass felt **too slow** and had a **buzzy bed** (saw/square + long releases + slowcat stretch). Second pass **raised tempo**, **shortened slowcat**, **removed saw/square**, **shortened releases** and reduced wash.
- **Wedding slideshow — single consolidated Strudel arc (~5 min)**
  - `presets/strudel/wedding-photo-arc-5min.js`: **v5** — brighter mix; act3 as `slowcat` 10+10+10; second peak opens with **5-cycle piano solo** then 13-cycle drum burst; **v4** frozen as `wedding-photo-arc-5min.v4.js`.
- **Docs**
  - `docs/story-arc.md`, `docs/demo-matrix.md`, `docs/demo-audition-runbook.md`
  - `presets/shared/story-demo-index.json`

## User feedback captured (latest)

- Pace: **OK after second pass.**
- Buzz: **mostly gone after second pass.**
- Structure: **Act 1 and Act 3 still feel a bit similar** across demos — needs another pass to widen the emotional gap.
- Requested: **one combined audition file** to listen to all six in sequence — **not implemented yet** (next change).

## Not done / backlog

- Combine six demos into **`presets/strudel/demos/all-demos-audition.js`** (or similar) for one-shot listening.
- Refine **Act 1 vs Act 3** contrast per demo (without reintroducing buzz).
- Optional: single-window **Strudel + Hydra** shell; **Web MIDI** mapping for KeyLab.
- Expand chosen direction into longer performance structures (see **`wedding-photo-arc-5min.js`** for one ~5 min template).

## How to try Strudel demos

1. Open [Strudel REPL](https://strudel.cc/).
2. Paste the contents of one file under `presets/strudel/demos/*.js`, or the consolidated **`presets/strudel/wedding-photo-arc-5min.js`**.
3. Play / refresh after edits ([getting started](https://strudel.cc/learn/getting-started/)).

## Repo hygiene

This folder is intended to stay **small and text-first** (presets + docs + light scripts). Do not commit large binaries, recordings, or secrets.
