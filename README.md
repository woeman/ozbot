# OzBot

An Australian economic multi-simulator: one shared economy, a 3D map of Australia as the hub, the
Treasurer and Reserve Bank seats, and five business sub-games.

This repository holds the **map hub**. It covers milestones 2 and 3 of the build: the map, the monthly clock and
the two national seats, with the first business connected: Kurrajong Downs, a cattle and cropping farm at Dalby on the Darling Downs (milestone 3).
The other four businesses are on the map but not yet playable.

## Play it

Double-click `index.html`. It runs in Chrome, Edge, Safari or Firefox with no server and no install.

- Choose a seat: Reserve Bank Governor, Treasurer, both, or Observe (both on autopilot).
- **Play** runs one month at a time (Space pauses). The clock stops when your seat owes a decision:
  the Governor before each of the eight Board meetings a year, the Treasurer before the May Budget.
- Click a number on the top bar for its chart, the news line for the full news, and a map marker for
  what that business faces this month.
- The **Markets** strip under the top bar trades through each month a day at a time. Month-end values are the
  economy's own; the daily moves between them and the share index are illustrative (see `hub/markets.js`).
- **Map, Jobs, Growth, Housing, Rain** at the bottom right tint the states by that number.
- Click the **Kurrajong Downs** marker at Dalby for the farm's own books, and **Play the farm** to run it yourself.
  A manager runs it while you are away. Finishing a month on the farm moves the whole country on a month.
- **Events** sets off a drought, a cyclone, a Chinese property slump and so on, for testing.
- The game saves itself in the browser every quarter. The menu saves to and loads from a file.
- No right-click is needed. Drag moves the map, scroll or pinch zooms, Shift-drag
  turns it, and the buttons at the bottom left do the same.

## How it is put together

| Folder | What it is |
|---|---|
| `hub/` | The hub. `game.js` is the rules of the two seats (pure, tested under node). `ui/` is the screen. `pre.js` places the five sites. |
| `map/` | A copy of the map prototype (option D, Vassalia Tabletop). Not edited here; see `map/SYNC.md`. |
| `vendor/ozbot-economy.mjs` | The shared economy, built from [woeman/Commonwealth](https://github.com/woeman/Commonwealth) (`src/ozbot/`, `npm run build:ozbot`). Its guide is `docs/OZBOT_ECONOMY.md` in that repo. |
| `hub/farm/` | Kurrajong Downs in the hub. `farm.js` runs the farm each month and reports to the economy (pure, tested). `screen.js` is the Dalby panel and the frame that opens the farm game. |
| `hub/station/` | Bullwaddy Station in the hub, built the same way as the farm: `station.js` runs it each month, `screen.js` is the Tennant Creek panel and the frame that opens the game. |
| `vendor/station-linked.mjs` | The station's rules with no screen, built from [woeman/nt-station](https://github.com/woeman/nt-station) (`js/linked/`). Refresh with `tools/sync-station.sh`. |
| `vendor/kd-linked.mjs` | The farm's rules with no screen, built from [woeman/kurrajong-downs](https://github.com/woeman/kurrajong-downs) (`js/linked/`). Refresh with `tools/sync-farm.sh`. |
| `dist/hub.js` | The built bundle that `index.html` loads. Committed so the game runs straight from a download. |

```
npm install
npm run build          # rebuild dist/hub.js after changing hub/ or map/
npm test               # the seat rules (node)
npm run test:browser   # plays both seats in a real browser; SHOTS=shots saves screenshots
```

The fonts (Cinzel and Alegreya Sans) load from Google Fonts when online and fall back to system fonts
offline. They will be bundled when the desktop app is packaged.

## The farm game

**Play the farm** opens Kurrajong Downs in a frame over the map. By default it loads the farm's public page
(https://woeman.github.io/kurrajong-downs/, which needs the internet). For a copy that works offline, run
`tools/sync-farm.sh ../kurrajong-downs --page`: it puts the whole farm game in `farm/` beside `index.html`
(about 30 MB, not committed), and the hub uses that instead.

## The cattle station

**Bullwaddy Station** sits on the Barkly Tableland near Tennant Creek: 8,400 square kilometres and about
24,000 Brahman cattle. It began as a copy of Kurrajong Downs and is connected the same way. A manager runs it
each month and reports to the economy, and **Play the station** opens the game in a frame over the map
(by default from https://woeman.github.io/nt-station/). It reads the beef price, Barkly weather and the
live export trade out of Darwin from the shared economy, so a suspension of the trade on the map shuts the
boats on the station. For an offline copy run `tools/sync-station.sh ../nt-station --page`, which fills
`station/` beside `index.html` (not committed).
