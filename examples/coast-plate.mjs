import {geoEquirectangular, geoPath} from "../src/index.js";

const proj = geoEquirectangular().scale(100).translate([200, 100]);
const coast = {type: "LineString", coordinates: [[0, 0], [40, 10], [40, 30]]};
const dock = {type: "LineString", coordinates: [[0, 0], [8, 0]]};
const path = geoPath(proj);

function trim(n) {
  return (Math.round(n * 1000) / 1000).toFixed(3).replace(/\.?0+$/, "");
}

function plate(obj, arg) {
  if (!obj || typeof obj.plate !== "function") return "missing";
  const pts = obj.plate(arg);
  if (!pts || !pts.length) return "missing";
  return pts.map((p) => `${trim(p[0])} ${trim(p[1])}`).join(" ");
}

console.log("ink", path(coast));
console.log("sheet", plate(path, coast));
console.log("press", plate(proj, coast));
console.log("ink2", path(dock));
console.log("sheet2", plate(path, dock));
console.log("press2", plate(proj, dock));
