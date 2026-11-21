const titles = {
  clouds: { en: "Evening Clouds", zh: "暮云" },
  present: { en: "Sunlit Study", zh: "晴窗" },
  future: { en: "Glass Garden", zh: "光庭" },
  republic: { en: "Forest Light", zh: "林光" },
  tang: { en: "Distant Peaks", zh: "远山" },
  mingqing: { en: "Water Lane", zh: "水巷" },
  ice: { en: "Snowfield", zh: "雪原" },
  chaos: { en: "Starfield", zh: "星海" }
};
const redesigned = ["republic", "tang", "mingqing", "ice", "chaos"];
const retained = ["clouds", "present", "future"];
const directory = id => redesigned.includes(id) ? "atlas-minimal" : "atlas-refined";
const source = (id, variant = "") => `/assets/images/${directory(id)}/${id}${variant}.webp`;
const fullArtURL = /\/assets\/images\/(?:atlas-refined\/(?:clouds|present|future)|atlas-minimal\/(?:republic|tang|mingqing|ice|chaos))(?:-mobile)?\.webp(?:\?|$)/;
const thumbnailURL = /\/assets\/images\/(?:atlas-refined\/(?:clouds|present|future)|atlas-minimal\/(?:republic|tang|mingqing|ice|chaos))-thumb\.webp(?:\?|$)/;
const retiredURL = /\/images\/atlas\/|\/retired-wallpapers\/|\/bronze(?:-mobile|-thumb)?\.webp|\/atlas-refined\/(?:republic|tang|mingqing|ice|chaos)(?:-mobile|-thumb)?\.webp/;
module.exports = { titles, redesigned, retained, directory, source, fullArtURL, thumbnailURL, retiredURL };
