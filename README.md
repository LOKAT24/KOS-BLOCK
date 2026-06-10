# kOS Block — Visual KerboScript Editor

A web app for building [**kOS**](https://ksp-kos.github.io/KOS_DOC/) rocket-flight
scripts for *Kerbal Space Program* by snapping together visual blocks, instead of
writing KerboScript (`.ks`) by hand. Drag blocks, and the corresponding
KerboScript is generated live — or type/paste KerboScript and watch it turn back
into blocks.

🚀 **Live demo:** https://lokat24.github.io/KOS-BLOCK/

## Features

- **Visual → code** — build programs with [Blockly](https://developers.google.com/blockly)
  blocks; KerboScript is generated in real time.
- **Editable code panel** — a two-way editor: edit the generated KerboScript and
  it re-parses into blocks (with click-to-navigate between text and blocks).
- **Import `.ks` files** — existing KerboScript is parsed into blocks; anything
  unsupported falls back to raw blocks with a report of what wasn't recognized.
- **Export** — copy to clipboard or download the generated `.ks`.
- **Rich block set** — flight control, staging, flow control (`UNTIL` / `FROM` /
  `FOR..IN` / `WHEN..THEN`), variables & scope (`LOCAL` / `GLOBAL` / `LOCK`),
  structures & **PID loops**, vectors & maths, time warp, and more.
- **Examples** — ready-to-load programs grouped into *Basics* and
  *Practical (PID & full programs)* (PID hover, PID soft landing, auto-staging
  launch to orbit, engine list readout).
- **Autosave** — your workspace is kept in `localStorage` between sessions.

## Getting started

Requires [Node.js](https://nodejs.org/) 18+.

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173/)
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Deploying to GitHub Pages

The app is published to GitHub Pages from the `gh-pages` branch:

```bash
npm run deploy   # builds, then pushes dist/ to the gh-pages branch
```

`vite.config.js` sets `base: '/KOS-BLOCK/'` for builds so asset URLs resolve under
the Pages path. In the repository **Settings → Pages**, set the source to the
`gh-pages` branch (root).

## Project structure

```
src/
  main.js          App wiring: Blockly workspace, editor sync, toolbar
  blocks.js        Custom kOS block definitions
  field_suffix.js  Custom dropdown field for object suffixes
  suffixes.js      Curated per-type kOS suffix lists
  generator.js     Blockly → KerboScript code generator
  parser.js        KerboScript → blocks (import)
  toolbox.js       Block palette / categories
  example.js       Built-in example programs
  highlight.js     KerboScript syntax highlighting
  validate.js      Lightweight block validation
  style.css        Styles
kOS-documentation/ kOS reference docs (see Licenses below)
```

## Licenses & acknowledgements

This project depends on the following open-source libraries:

| Library | License | Use |
| --- | --- | --- |
| [Blockly](https://github.com/google/blockly) | Apache-2.0 | Visual block editor (runtime dependency) |
| [Vite](https://github.com/vitejs/vite) | MIT | Build tool / dev server (dev dependency) |
| [gh-pages](https://github.com/tschaub/gh-pages) | MIT | Publishing to GitHub Pages (dev dependency) |

Blockly is © Google LLC and distributed under the Apache License 2.0; a copy of
that license ships with the package in `node_modules/blockly`.

The reference material under [`kOS-documentation/`](kOS-documentation/) is taken
from the [kOS project documentation](https://github.com/KSP-KOS/KOS) (kOS is
licensed under **GPL-3.0**) and is included for convenience only. *Kerbal Space
Program* and kOS are the property of their respective owners; this project is an
unofficial, fan-made tool and is not affiliated with or endorsed by them.
