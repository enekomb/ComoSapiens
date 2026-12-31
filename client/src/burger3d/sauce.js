import { DoubleSide } from "three";
import { FULL_TURN, createGlossyMaterial, createRandom, createSheet, smoothStep } from "./helpers";

const SAUCE_COLORS = {
  mayonnaise: "#fbf1d2",
  aioli: "#f3e6b4",
  truffle: "#5a463a",
  ketchup: "#c01a10",
  barbecue: "#5a1f0e",
  mustard: "#e5a60a",
  "hot-sauce": "#dc3a10",
};
const DEFAULT_COLOR = "#eadfb0";
const DRIP_COUNT = 7;

/** Returns how far the sauce runs down at each angle. */
function createDrips(random) {
  const drips = Array.from({ length: DRIP_COUNT }, (_, index) => ({
    angle: ((index + random() * 0.7) / DRIP_COUNT) * FULL_TURN,
    width: 0.09 + random() * 0.06,
    length: 0.09 + random() * 0.17,
  }));
  return (angle) =>
    drips.reduce((total, drip) => {
      const difference = angle - drip.angle;
      const shortestGap = Math.atan2(Math.sin(difference), Math.cos(difference));
      return total + drip.length * Math.exp(-Math.pow(shortestGap / drip.width, 2));
    }, 0);
}

export function createSauce(sauceCode, position) {
  const color = SAUCE_COLORS[sauceCode] ?? DEFAULT_COLOR;
  const getDripLength = createDrips(createRandom(31 + position * 17));
  const object = createSheet({
    getRadius: (angle) =>
      0.99 + 0.025 * Math.sin(angle * 4 + position) + Math.min(0.055, getDripLength(angle) * 0.35),
    getLift: (angle, progress) => 0.03 - smoothStep(0.93, 1, progress) * (0.05 + getDripLength(angle)),
    centerColor: color,
    edgeColor: color,
    material: createGlossyMaterial({ vertexColors: true, side: DoubleSide, roughness: 0.18, clearcoat: 1 }),
    segments: 320,
  });
  return { object, height: 0.04 };
}
