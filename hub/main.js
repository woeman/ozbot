// OzBot hub entry. Order matters: pre.js prepares the page for the map, the map boots itself on import,
// then the hub's panels start on top of it.
import "./pre.js";
import "../map/src/main.js";
import { startHub } from "./ui/ui.js";
import { startWeather } from "./weather/index.js"; // --- polish (map + weather) ---

if (window.oz && window.oz.ready) {
  try { startHub(window.oz); }
  catch (e) { console.error(e); const l = document.getElementById("loading"); l.style.display = "grid"; l.textContent = "The hub could not start: " + e.message; }
  try { startWeather(window.oz); } catch (e) { console.warn("weather", e); } // --- polish (map + weather) --- named weather patterns on the map, window.ozWeatherSummary, radio ambience
}
