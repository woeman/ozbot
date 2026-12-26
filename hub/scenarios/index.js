// The scenarios, in the order the picker shows them. Each file is data (see run.js for the fields).
import gfc from "./gfc.js";
import covid from "./covid.js";
import inflation from "./inflation.js";
import miningboom from "./miningboom.js";
import tradeban from "./tradeban.js";
import megadrought from "./megadrought.js";

export const SCENARIOS = [gfc, covid, inflation, miningboom, tradeban, megadrought];
export const SCENARIO_BY_ID = Object.fromEntries(SCENARIOS.map((s) => [s.id, s]));
export { ScenarioRun, shareLink, readLink, resultText, measure, fmt, dateWords } from "./run.js";
