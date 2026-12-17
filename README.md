# TACHKILA – 4-4-2 Lineup Builder

An interactive **4-4-2 lineup builder** for a fictional amateur football club (Atlas FC). You manage the squad and place players on a pitch built with native CSS Grid, without reloading the page.

Individual project for the web development training at **YouCode Safi**.

**Live demo:** https://brf-3.vercel.app

![Tachkila lineup builder with the 4-4-2 formation filled](screenshot.png)

## Features

- Add a player from a modal: full name, position (Gardien, Défenseur, Milieu, Attaquant) and number (1 to 99).
- Squad list in the sidebar rendered from an HTML `<template>`, one card per player (number, name, coloured dot).
- Click a card to select a player, then pick a position in the select to place him on the pitch.
- A position holds one player: placing a new player in a taken position replaces the previous one.
- Edit the selected player (name, number and position) in a prefilled modal, or delete him (he also leaves the pitch).
- Live squad counter ("x joueur(s)").
- Everything is saved in `localStorage` (key `localstoragedata`) and restored on reload.
- Responsive layout for tablet and mobile; modals close with `Esc` or a click on the backdrop.

## Colour code

| Position | Short | Colour |
|---|---|---|
| Gardien | GB | Yellow / amber |
| Défenseur | DEF | Blue |
| Milieu | MIL | Green |
| Attaquant | ATT | Red |

The legend is in the header and each player card shows a dot in the colour of his position.

## Tech stack

| Technology | Usage |
|---|---|
| HTML5 | Structure, modals, `<template>` for player cards |
| Tailwind CSS v4 (CDN) | Layout and styling of the interface |
| CSS Grid (native, `style.css`) | The pitch and its 11 positions |
| Vanilla JavaScript (ES6) | DOM manipulation, events, state management |
| localStorage | Saving the squad in the browser |
| Vercel | Hosting |

## Project structure

```
brf-3-tashkila-/
├── index.html      # Page structure: header, sidebar, pitch, modals, player template
├── style.css       # Native CSS Grid for the pitch and the 11 positions
├── script.js       # App logic: state, rendering, events, localStorage
├── images/
│   └── logo-2048.png
└── README.md
```

## The pitch (CSS Grid)

The pitch is a `12 × 9` grid (`repeat(12, 1fr)` × `repeat(9, 1fr)`). Position cells are placed with `grid-column` and `grid-row`; the goalkeeper takes 2 columns × 3 rows, the other positions take 2 columns.

| Position | Class | Column | Row |
|---|---|---|---|
| Goalkeeper | `.gb` | 1 / 3 | 4 / 7 |
| Left back | `.dg` | 4 / 6 | 2 |
| Centre back 1 | `.dc-1` | 3 / 5 | 4 |
| Centre back 2 | `.dc-2` | 3 / 5 | 6 |
| Right back | `.dd` | 4 / 6 | 8 |
| Left midfielder | `.mg` | 8 / 10 | 2 |
| Centre midfielder 1 | `.mc-1` | 7 / 9 | 4 |
| Centre midfielder 2 | `.mc-2` | 7 / 9 | 6 |
| Right midfielder | `.md` | 8 / 10 | 8 |
| Striker 1 | `.bu-1` | 11 / 13 | 3 |
| Striker 2 | `.bu-2` | 11 / 13 | 8 |

The values of the position `<select>` in the sidebar match these class names, so JavaScript can find the right cell directly.

## Data model

Players are stored in an array of objects, synchronised with `localStorage` (key `localstoragedata`) using `JSON.stringify` / `JSON.parse`.

```json
{
  "id": 1761570000000,
  "name": "Ayoub Mansouri",
  "number": "7",
  "role": "milieu",
  "slot": "mc-1"
}
```

| Field | Description |
|---|---|
| `id` | Unique identifier generated with `Date.now()` (players are identified by id, not by number) |
| `name` | Full name |
| `number` | Shirt number (1 to 99) |
| `role` | `gardien`, `defenseur`, `milieu` or `attaquant` |
| `slot` | Assigned pitch position (`gb`, `dc-1`, `mc-2`…) or empty if not placed |

## How to use

1. Click **+ Ajouter un joueur**, fill in the name, choose a position, enter a number and click **Ajouter**.
2. The player appears in **Liste des joueurs**. Click his card to select him.
3. Pick a position in the **Choisir une position** select to place him on the pitch.
4. With a player selected, use **Modifier** to change his name, number or position, or **Supprimer** to remove him.

## Run locally

No build step is needed. Tailwind CSS is loaded from a CDN, so an internet connection is required.

```bash
git clone https://github.com/pinkjaguar007/brf-3-tashkila-.git
cd brf-3-tashkila-
# open index.html in the browser, or use the Live Server extension in VS Code
```

## Author

Younes Wardi – YouCode Safi
GitHub: [@pinkjaguar007](https://github.com/pinkjaguar007)
