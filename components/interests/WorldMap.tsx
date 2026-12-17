import type { CSSProperties } from "react";
import { outside } from "@/content/content";

type Point = readonly [lon: number, lat: number];

/* Rough coastlines, longitude then latitude. Only used to decide which dots are land: there are no borders. */
const LAND: number[][] = [
  [-168, 66, -156, 71, -125, 70, -95, 72, -82, 68, -94, 59, -88, 56, -80, 52, -79, 58, -77, 62, -65, 60, -56, 52, -65, 45, -70, 42, -75, 36, -81, 30, -80, 25, -83, 29, -90, 29.5, -97, 27, -97, 20, -90, 18.5, -87, 21, -88, 16, -83, 14, -82, 9, -78, 8, -85, 10.5, -95, 15.5, -105, 20, -112, 29, -117, 33, -124, 41, -124, 48, -135, 58, -150, 60, -160, 56, -165, 60],
  [-90, 73, -72, 71, -62, 66, -72, 63, -84, 70],
  [-57, 75, -20, 75, -24, 70, -40, 65, -44, 60, -52, 66],
  [-78, 8, -72, 12, -62, 10.5, -51, 4, -35, -6, -39, -14, -41, -22, -48, -27, -57, -36, -65, -42, -68, -50, -69, -54, -74, -50, -73, -38, -71, -20, -76, -14, -81, -5, -80, 1],
  [-17, 15, -16, 24, -10, 30, -6, 35.5, 10, 37, 11, 33.5, 20, 31, 32, 31, 37, 21, 43, 12, 51, 12, 48, 5, 40, -4, 40, -15, 35, -22, 32, -28, 27, -34, 18, -34, 12, -17, 13, -6, 9, 1, 9, 4.5, -5, 5, -12, 8],
  [-9, 37, -9, 43, -1, 44, -4, 48, 4, 52, 9, 54, 11, 57, 14, 54.5, 21, 55, 24, 59, 29, 60, 22, 61, 25, 65.5, 20, 64, 17, 60, 14, 56, 11, 59, 5, 60, 12, 66, 20, 70, 30, 71, 42, 67, 55, 68, 68, 69, 80, 73, 105, 77, 130, 72, 160, 70, 179, 69, 179, 65, 163, 60, 162, 55, 156, 52, 156, 58, 142, 59, 136, 54, 141, 49, 132, 43, 128, 39, 129, 35.5, 126, 34.5, 125, 39, 121, 40, 118, 38, 122, 37, 120, 33, 121, 28, 115, 22.5, 108, 21, 109, 12, 105, 9, 101, 13, 103, 3, 101, 3, 98, 9, 97, 17, 91, 22.5, 86, 20, 80, 15, 80, 11, 77.5, 8, 73, 17, 72, 21, 67, 25, 57, 26, 51, 28, 48, 30, 51, 25, 56, 25, 59, 22, 52, 16, 43, 12.5, 39, 21, 35, 28, 34, 31, 36, 36, 27, 37, 26, 40, 23, 38, 19, 42, 13, 45.5, 18, 40, 16, 38, 10, 44, 3, 43, 0, 39, -5, 36],
  [-6, 50, 2, 51, -1, 55, -2, 59, -7, 57, -4, 54],
  [-10, 51.5, -6, 52, -6, 55, -9, 54.5],
  [-24, 63.5, -13, 63.5, -14, 67, -23, 67],
  [130, 31, 135, 33, 141, 35, 143, 40, 146, 44, 141, 46, 138, 38, 131, 35],
  [79, 6, 82, 6, 81, 10],
  [95, 6, 105, -2, 106, -6, 101, -4],
  [105, -6, 115, -7, 115, -9.5, 106, -8.5],
  [109, 1, 117, 7, 119, 1, 115, -4, 110, -3],
  [119, -6, 119, 1, 125, 2, 123, -5],
  [131, 0, 141, -2, 151, -10, 143, -10, 138, -8, 133, -4],
  [119, 19, 123, 19, 127, 6, 122, 6],
  [114, -22, 122, -18, 131, -12, 136, -12, 137, -16, 142, -11, 146, -19, 153, -26, 150, -37, 144, -38.5, 138, -35, 131, -31.5, 116, -35],
  [144, -40, 149, -40, 147, -44],
  [172, -34, 179, -38, 173, -42, 168, -47, 166, -46],
  [43, -25, 47, -26, 51, -14, 43, -16],
  [-85, 23, -74, 19, -80, 24],
];
const SEAS: number[][] = [
  [28, 41.5, 41, 41.5, 39, 46, 31, 46],
  [48, 37, 54, 37, 52, 47, 47, 45],
];

const W = 800;
const H = 300;
const STEP = 8;
const toX = (lon: number) => ((lon + 170) / 350) * W;
const toY = (lat: number) => ((75 - lat) / 131) * H;

function inside(shape: number[], lon: number, lat: number) {
  let hit = false;
  for (let i = 0, j = shape.length - 2; i < shape.length; j = i, i += 2) {
    const [xi, yi, xj, yj] = [shape[i]!, shape[i + 1]!, shape[j]!, shape[j + 1]!];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

/* Worked out on the server; the page only gets the finished path */
let dots = "";
for (let y = STEP / 2; y < H; y += STEP) {
  for (let x = STEP / 2; x < W; x += STEP) {
    const lon = (x / W) * 350 - 170;
    const lat = 75 - (y / H) * 131;
    const land = LAND.some((s) => inside(s, lon, lat)) && !SEAS.some((s) => inside(s, lon, lat));
    if (land) dots += `M${x} ${y}h0`;
  }
}

const HOME: Point = [77.2, 28.6];
const PLACES: Record<string, Point> = {
  Washington: [-77, 38.9],
  Brussels: [4.4, 50.9],
  Moscow: [37.6, 55.8],
  Beijing: [116.4, 39.9],
  Canberra: [149.1, -35.3],
};

function arc([lon, lat]: Point) {
  const [x1, y1, x2, y2] = [toX(HOME[0]), toY(HOME[1]), toX(lon), toY(lat)];
  const lift = 18 + Math.abs(x2 - x1) * 0.22;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${((x1 + x2) / 2).toFixed(1)} ${(Math.min(y1, y2) - lift).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/** A dotted world with a route going out from New Delhi to one capital after another. */
export function WorldMap() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="map-world" aria-hidden="true">
      <path d={dots} className="map-dots" />
      {outside.interests.routes.map((name, i) => {
        const to = PLACES[name];
        if (!to) return null;
        return (
          <g key={name} style={{ "--i": i } as CSSProperties}>
            <path d={arc(to)} pathLength={1} className="map-route" />
            <circle cx={toX(to[0])} cy={toY(to[1])} r={6} className="map-stop" />
          </g>
        );
      })}
      <circle cx={toX(HOME[0])} cy={toY(HOME[1])} r={6} className="map-ring" />
      <circle cx={toX(HOME[0])} cy={toY(HOME[1])} r={6} className="map-home" />
    </svg>
  );
}

/** The capital the route is on its way to, in step with the map */
export function RouteNames() {
  return (
    <span className="map-names" aria-hidden="true">
      {outside.interests.routes.map((name, i) => (
        <span key={name} style={{ "--i": i } as CSSProperties}>
          {name}
        </span>
      ))}
    </span>
  );
}
