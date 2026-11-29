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
| `vendor/kd-linked.mjs` | The farm's rules with no screen, built from [woeman/kurrajong-downs](https://github.com/woeman/kurrajong-downs) (`js/linked/`). Refresh with `tools/sync-farm.sh`. |
| `hub/shocks/` | Milestone 5. `catalogue.js` is every shock (odds, places, tiers, effects, headlines, the "why"). `engine.js` rolls them each month from the weather and the state of the economy, paces them, and applies response cards. `responses.js` is the Treasurer's and Reserve Bank's cards. `managers.js` is the stand-in manager for each business that is not connected yet. Pure, tested under node. |
| `hub/observe/commentary.js` | The explainer: news items that say why the numbers moved. |
| `hub/fx/` | What the map draws for events: fire fronts, flood water, cyclones, and arrows from Canberra and Martin Place. See its README. |
| `dist/hub.js` | The built bundle that `index.html` loads. Committed so the game runs straight from a download. |

```
npm install
npm run build          # rebuild dist/hub.js after changing hub/ or map/
npm test               # the seat rules (node)
npm run test:browser   # plays both seats in a real browser; SHOTS=shots saves screenshots
node tools/calibrate-shocks.mjs 60 6 standard   # 60 years, 6 seeds: output gap, debt and event counts with and without shocks
```

The fonts (Cinzel and Alegreya Sans) load from Google Fonts when online and fall back to system fonts
offline. They will be bundled when the desktop app is packaged.

## The farm game

**Play the farm** opens Kurrajong Downs in a frame over the map. By default it loads the farm's public page
(https://woeman.github.io/kurrajong-downs/, which needs the internet). For a copy that works offline, run
`tools/sync-farm.sh ../kurrajong-downs --page`: it puts the whole farm game in `farm/` beside `index.html`
(about 30 MB, not committed), and the hub uses that instead.

## Shocks, autopilot and Observe mode

- **Random events** arrive on their own: bushfires, floods, cyclones, hail, heatwaves, frost, mouse and locust
  plagues, drought, foot-and-mouth, pandemics, a trade ban, a global financial crisis, commodity crashes, bank
  failure, port strikes, blackouts, cyber attacks, and good news too (bumper harvests, record snow, a great
  vintage, export deals, booms). Weather events follow the season, El Niño or La Niña, and how much fuel has
  built up. Financial ones follow how stretched the economy is. No more than one severe and two major events
  run at once, and a breather follows each big one.
- **Response cards.** A big event asks the Treasurer, and sometimes the Reserve Bank, to choose a response.
  Each card says what it costs and what it trades away. A seat on autopilot answers by itself.
- **Insurance.** The Treasury drawer has standing programmes (hazard reduction, biosecurity, grid investment)
  that make some disasters rarer or milder for a small yearly cost.
- **Autopilot everywhere.** Businesses that are not connected yet are run by a stand-in manager, which shuts,
  slows or expands with events and files the same monthly report a real game will.
- **Observe mode** (welcome screen, the Observe button, or the menu) puts everything on autopilot, slows the
  clock so each story can be read, moves the camera to it, and shows what happened, why, and what it leads to.
- **The Events button** opens the console: random events on or off, how rough the world is, and any event set
  off by hand at any size.
- Opening the page with `?quiet` starts with random events off.
