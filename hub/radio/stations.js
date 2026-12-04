// The hub radio's stations. Music: Will's own tracks (Suno) from his Documents (Anatolia 81 soundtrack) and the
// Kurrajong Downs score. Weather sounds: from his Documents (penthouse-ambience), re-encoded to 64 kbps mono.
// Paths are relative to the page (index.html), so they work double-clicked and on the live site.
const M = "hub/radio/music/";
export const STATIONS = [
  { id: "outback", name: "Outback FM", blurb: "Slow country from the Darling Downs to the Top End", tracks: [
    { title: "Long Paddock", src: M + "country-long-paddock.mp3" },
    { title: "Seasons", src: M + "country-seasons.mp3" },
    { title: "First Rain", src: M + "country-first-rain.mp3" },
    { title: "Empty Country", src: M + "country-empty-country.mp3" },
    { title: "Kurrajong Downs (theme)", src: M + "country-title.mp3" },
  ] },
  { id: "silkroad", name: "Silk Road Radio", blurb: "Sounds from the old trade routes (Anatolia 81)", tracks: [
    { title: "Caravan Routes", src: M + "caravan-routes.mp3" },
    { title: "Anatolian Dawn", src: M + "anatolian-dawn.mp3" },
    { title: "Crossroads of Anatolia", src: M + "crossroads-of-anatolia.mp3" },
    { title: "Candlelit Academies", src: M + "candlelit-academies.mp3" },
  ] },
  { id: "drama", name: "Parliament Drama", blurb: "Big themes for budget nights and crises", tracks: [
    { title: "Imperial Advance", src: M + "imperial-advance.mp3" },
    { title: "The Anatolian Triumph", src: M + "the-anatolian-triumph.mp3" },
    { title: "The Last Banner", src: M + "the-last-banner.mp3" },
  ] },
];
export const AMBIENCE = { rain: "hub/radio/ambience/rain-glass.mp3", storm: "hub/radio/ambience/city-rain.mp3", fire: "hub/radio/ambience/fire.mp3" };
