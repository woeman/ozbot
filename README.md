# OzBot

An Australian economic multi-simulator: one shared economy, a 3D map of Australia as the hub, the
Treasurer and Reserve Bank seats, and five business sub-games.

This repository holds the **map hub**. It covers milestones 2 and 3 of the build: the map, the monthly clock and
the two national seats, with the first business connected: Kurrajong Downs, a cattle and cropping farm at Dalby on the Darling Downs (milestone 3).
The other four businesses are on the map but not yet playable.

## Play it

**Online:** https://woeman.github.io/ozbot/ (the hub with the farm, Mountainside and the NT station, rebuilt on every push to main by `.github/workflows/pages.yml` and `tools/build-site.sh`).

Or double-click `index.html`. It runs in Chrome, Edge, Safari or Firefox with no server and no install.

- Choose a seat: Reserve Bank Governor, Treasurer, both, or Observe (both on autopilot).
- **Play** runs one month at a time (Enter plays and pauses; Space clicks whatever is under the pointer). The clock stops when your seat owes a decision:
  the Governor before each of the eight Board meetings a year, the Treasurer before the May Budget (asked as April
  ends), and either seat when a disaster needs a response. A response card is answered with a click, never by Enter or Space.
- The **Budget** screen adds your draft up in dollars as you move the sliders, warns before a very large giveaway
  or squeeze, and sums up what you decided and what to watch (`hub/budget.js`).
- Click a number on the top bar for its chart, the news line for the full news, and a map marker for
  what that business faces this month.
- The **Markets** strip under the top bar trades through each month a day at a time. Month-end values are the
  economy's own; the daily moves between them and the share index are illustrative (see `hub/markets.js`).
- **Map, Jobs, Growth, Housing, Rain** at the bottom right tint the states by that number, with a key to the colours.
- Click the **Kurrajong Downs** marker at Dalby for the farm's own books, and **Play the farm** to run it yourself.
  A manager runs it while you are away. Finishing a month on the farm moves the whole country on a month.
- **Events** sets off a drought, a cyclone, a Chinese property slump and so on, for testing.
- The game saves itself in the browser every quarter. The menu saves to and loads from a file.
- No right-click is needed. Drag moves the map, scroll or pinch zooms (two fingers on a trackpad slide it), Shift-drag
  turns and tilts it, W A S D move, the left and right arrows turn, up and down tilt, and the buttons at the bottom left
  do the same. The farm, the station and Mountainside use exactly the same controls (`hub/nav/oz-nav.js`, copied into
  each game by `tools/sync-nav.sh`).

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
| `hub/advisors/` | The advisory team: six economists in 3D who brief the player, run the lessons and answer questions. See "The advisers" below. |
| `dist/advisors.js`, `dist/advisors-3d.js` | The advisers' own two bundles. `dist/hub.js` does not contain them and does not need them. |
| `hub/shocks/` | Milestone 5. `catalogue.js` is every shock (odds, places, tiers, effects, headlines, the "why"). `engine.js` rolls them each month from the weather and the state of the economy, paces them, and applies response cards. `responses.js` is the Treasurer's and Reserve Bank's cards. `managers.js` is the stand-in manager for each business that is not connected yet. Pure, tested under node. |
| `hub/observe/commentary.js` | The explainer: news items that say why the numbers moved. |
| `hub/round.js`, `hub/budget.js`, `hub/glossary.js` | Small pure helpers: the one rounding every panel and the goal share; a Budget's size in dollars with its warning; one plain sentence for each piece of jargon. |
| `hub/politics.js`, `hub/report.js` | Voters, polls, the two parties, Budget night, elections and the ways a game ends; and the report card. See "Politics and endings" below. `hub/ui/politics-ui.js` is their screens. |
| `hub/fx/` | What the map draws for events: fire fronts, flood water, cyclones, and arrows from Canberra and Martin Place. See its README. |
| `dist/hub.js` | The built bundle that `index.html` loads. Committed so the game runs straight from a download. |

```
npm install
npm run build          # rebuild dist/hub.js after changing hub/ or map/
npm test               # the seat rules (node)
npm run test:browser   # plays both seats in a real browser; SHOTS=shots saves screenshots
npm run test:advisers  # the advisory team in a real browser (slow without a graphics card)
node tools/calibrate-shocks.mjs 60 6 standard   # 60 years, 6 seeds: output gap, debt and event counts with and without shocks
npm run balance        # 13 play styles x 40 years x 12 games against real Australian figures (about 8 minutes)
npm run balance -- --scenario observe --check   # fails if autopilot drifts outside the bands in tools/balance-targets.json
npm run balance -- --impulse                    # what a rate rise and a spending rise do, as a controlled experiment
```

The fonts (Cinzel and Alegreya Sans) load from Google Fonts when online and fall back to system fonts
offline. They will be bundled when the desktop app is packaged.

## How believable the economy is

`tools/balance.mjs` plays long games with nobody at the controls and with different kinds of player, and
sets the result beside Australia from 1993 to 2019 (`tools/balance-targets.json`, built from the RBA series
in the project's reference data). On autopilot with events on, 40 years x 16 games, December 2026:

| | Before | Now | Australia |
|---|---|---|---|
| Growth, how much it varies (sd, points) | 1.66 | 1.24 | 1.07 |
| Quarters with the economy smaller than a year before | 10.4% | 4.2% | 2.2% |
| Recessions a decade | 2.0 | 1.1 | 0.3 |
| Inflation, average and range | 2.6, -2.1 to 8.6 | 2.5, -0.1 to 5.9 | 2.5, -0.3 to 6.1 |
| Unemployment, average | 5.2 | 4.9 | 6.3 (4 to 4.5 lately) |
| Current account in the first four years, % of GDP | +0.8 | -0.9 | -4.1 |
| Government debt after 40 years, % of GDP | 43 to 157 | 36 to 65 | |
| The dollar, range in US cents | 55 to 84 | 53 to 95 | 49 to 107 |

Still rough, in order of how much it matters for teaching:

1. **Interest rates were biting too hard; this is now close.** One point on the cash rate for two years costs
   about 0.8% of GDP and 0.45 points of unemployment (it was 1.7% and 0.9). The Reserve Bank's own model says
   0.5 to 0.8% and 0.3 to 0.4 points. This uses three switches inside the Commonwealth engine that only OzBot
   turns on (balance pass 3; games saved before it keep their old settings). Inflation still falls about twice
   as far as the Bank's model says, and still starts to move in the first months, where the real thing takes a year.
   The campaign goal is 18 good months with unemployment at 5.5% or lower (it was 12 months at 5.0%, exactly
   where unemployment settles, so the result was a coin flip). Good months still lift every group of voters,
   but the election itself is now decided by the polls: see "Politics and endings" below.
2. **Extreme play still runs away, but it now ends the game.** Maximum spending at a 0.1% cash rate gives 30%
   inflation and the Governor resigns in late 2028; maximum cuts at 10% gives 17% unemployment and the party
   room replaces the Treasurer in January 2028.
3. **Trend growth is 2% a year**, where Australia averaged 3.2%, so the same size of shock is more likely
   to show up as a recession.
4. **The current account** starts in deficit, as it should, but drifts into surplus over decades.
5. **The dollar and unemployment** still move less than the real ones.

## Politics and endings

A campaign is three terms: elections in May 2030, 2033 and 2036 (every three years from the first May at
least three years after the game starts). `hub/politics.js` holds all of it and has no screen code.

- **Voters.** Five groups (the mortgage belt, renters and wage earners, retirees, business, the bush), each
  with its own weights on prices, jobs, pay, growth, mortgage rates, savings rates, home prices, the dollar and
  the Budget. A group's mood drifts toward what the economy deserves, about an eighth of the way each month, so
  voters feel the last year most. A rate rise pleases retirees and hurts the mortgage belt.
- **Polls.** Approval becomes a two-party vote, and the vote becomes seats in a 150-seat House, state by state.
  76 is a majority, 90 a landslide; fewer than 76 with the lead is a hung parliament.
- **Two invented parties**, Wattle (in office at the start) and Jacaranda. Lose an election while you hold the
  Treasury and the game ends; on autopilot the other party takes over with the opposite Budget habits.
- **Budget night.** Every Budget is scored by each group. Giveaways buy a short glow that fades in about a
  year, buy less when inflation or debt is high or the election is close, and losses hurt more than gains please.
  The Opposition replies. Help after a disaster earns lasting credit where it landed.
- **Endings** (campaign only, and only for a seat you hold): voted out; replaced by the party room after six
  months with approval under 30; a Governor who lets inflation pass 7% or fall below -1.5% for nine months
  resigns; a Governor who kept inflation inside 1 to 4% less than a third of the time is not reappointed; and
  the finale after the third election. Every ending shows the report card and offers "Play on in the sandbox".
- **Report card** (`hub/report.js`, menu "Report card" at any time): six subjects graded A to E against the
  targets and against Australia 1993 to 2019, what moved the polls, each election, and three lessons drawn from
  what happened. A scenario's own result appears on it through `game.scenarioResult()`.

`node tools/politics-check.mjs --seeds 16 --years 10` plays every style in `tools/balance.mjs` and prints
elections won and endings; `--pol k=v` tries a setting. The latest table is at the foot of `hub/politics.js`.
Scenario games show polls and Budget night but hold no election and have no ending of their own.

## Scenarios

Six real episodes, each played from its real opening month with the real opening numbers, a scripted world and
three or four tests set beside what Australia actually achieved. Choose **Scenarios** on the title screen, or
open one straight from a link: `?scenario=gfc` (add `&seed=123` to give everyone the same world).

| id | Scenario | Years | Seat |
| --- | --- | --- | --- |
| `gfc` | The global financial crisis | 2008 to 2011 | both |
| `covid` | The pandemic | 2020 to 2022 | Treasurer |
| `inflation` | The inflation spike | 2022 to 2025 | Governor |
| `miningboom` | The mining boom | 2005 to 2008 | both |
| `tradeban` | China's trade restrictions | 2020 to 2023 | Treasurer |
| `megadrought` | The big dry | 2018 to 2020 | Treasurer |

- Each scenario is one data file in `hub/scenarios/` (the fields are documented at the top of `run.js`): opening
  numbers, a month-by-month script of world events and "what really happened" news lines, the tests, the ending
  text, and a playbook of what Australia did. The playbook drives the hints a player sees ("What Australia did"
  on a response card, "Do what the Bank did" at a Board meeting).
- A scenario game has `goalInfo.mode === "scenario"`. Politics still runs the polls and Budget night, but no
  election is held and nothing ends the game except the scenario's last month. `game.scenarioResult()` feeds
  the first section of the report card.
- The economy stays its 2027 size; only the date, the rates and the ratios are historical. Mountainside's own
  calendar starts in 2027, so in an earlier year the company runs a whole number of years ahead
  (`Mountain.shift`) and its own screen shows that later year.
- `node tools/scenario-lab.mjs <id> [games] [policy]` plays a scenario with no browser under six play styles
  (`auto`, `nothing`, `history`, `advice`, `hints`, `splurge`) and prints every test. The balance to keep:
  `hints` and `history` win, `nothing` and `splurge` lose. `tests/scenarios.test.mjs` holds that line.

## The advisers

Six economists stand at the left of the screen and explain the game as it runs: Adam Smith (chief of staff,
markets and the businesses), Keynes (the Budget), Hayek (the cash rate and inflation), Ricardo (trade and
the dollar), Malthus (drought, fire and flood) and Rosa Luxemburg (jobs and households). Click the figure
for the team panel: this month's briefings, the Foundations lessons, questions a student might ask, and
the team.

| File | What it is |
|---|---|
| `hub/advisors/team.js` | Who they are and what each covers. |
| `hub/advisors/tips.js` | What they say. Pure rules over the game's snapshot, history and news (tested under node). Add a briefing here. |
| `hub/advisors/lessons.js` | The 14 Foundations lessons and the test that ticks each one off. |
| `hub/advisors/panel.js` | The dock, speech bubble and team panel. It reads the hub only through `window.hub` and `window.oz`, so `hub/ui/` has no adviser code in it. |
| `hub/advisors/stage.js` | The 3D figure: a small three.js canvas of its own, loaded after the map is up. |
| `hub/advisors/models/*.js` | The figures and their animation clips, as scripts (about 1 MB each, loaded one adviser at a time). |
| `hub/advisors/portraits.js` | Still portraits, shown until the 3D figure arrives or if the device cannot draw it. |

The figures come from Will's AGORA character pack (Meshy-generated, about 5 MB each as `.glb`). They are not
kept here in that form. `tools/build-advisors.mjs` shrinks each one (fewer triangles, quantised mesh, 1024px
WebP texture) and ships the animation clips once for everyone, since all the skeletons share bone names.
`tools/build-advisor-portraits.cjs` renders the stills. The results are `.js` files, not `.glb`, for two reasons: the hub must run by double-clicking `index.html`
(a browser will not fetch files from disk), and the playable link does not serve `.glb`. The pack's README
says to check Meshy's licence before commercial use outside AGORA.

Progress through the lessons and the quiet-mode switch are kept in the browser (`ozbot.advisors.v1`),
apart from the game save.

## The farm game

**Play the farm** opens Kurrajong Downs in a frame over the map. By default it loads the farm's public page
(https://woeman.github.io/kurrajong-downs/, which needs the internet). For a copy that works offline, run
`tools/sync-farm.sh ../kurrajong-downs --page`: it puts the whole farm game in `farm/` beside `index.html`
(about 30 MB, not committed), and the hub uses that instead.

## Mountainside

The Jindabyne marker is Mountainside, the property developer (`woeman/Mountainside`). A manager runs the company
every month and its report feeds the Snowy Monaro economy. **Play Mountainside** opens the game in a frame over
the map: time runs by the day there, and each time a month closes in Jindabyne the whole country moves on a month.
Its insurers stay inside Mountainside. The hub hears only the share of uninsured homes and what disasters cost.

* `vendor/ms-geo.js` and `vendor/ms-linked.js` are Mountainside's terrain and rules with no screen, built from
  that repo. They load after the map is up (about three seconds), and months that pass before then are replayed.
* The playable game is looked for in `mountain/` beside `index.html` first, then at the game's public page.
  `tools/sync-mountain.sh ../Mountainside --web` refreshes the vendor files and fills `mountain/` (about 22 MB,
  not committed) with the game as several smaller files; `--page` copies the single 22 MB page instead.
* `hub/mountain/` holds the hub's side. `tests/mountain.test.mjs` covers it, and `node tools/smoke-mountain.cjs`
  plays a month through the frame in a real browser (slow without a graphics card).
* The company is saved inside the hub's save and adds a little over 1 MB to it.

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
  A seat you held goes to the autopilot while you watch and comes back, with the clock stopped, when you leave.
  Election night moves on by itself.
- **The Events button** opens the console: random events on or off, how rough the world is, and any event set
  off by hand at any size.
- Opening the page with `?quiet` starts with random events off. `?new&seed=7` starts a new game in world 7: the
  same seed gives the same world to everyone who opens it, whichever seat they choose.

## The cattle station

**Bullwaddy Station** sits on the Barkly Tableland near Tennant Creek: 8,400 square kilometres and about
24,000 Brahman cattle. It began as a copy of Kurrajong Downs and is connected the same way. A manager runs it
each month and reports to the economy, and **Play the station** opens the game in a frame over the map
(by default from https://woeman.github.io/nt-station/). It reads the beef price, Barkly weather and the
live export trade out of Darwin from the shared economy, so a suspension of the trade on the map shuts the
boats on the station. For an offline copy run `tools/sync-station.sh ../nt-station --page`, which fills
`station/` beside `index.html` (not committed).
