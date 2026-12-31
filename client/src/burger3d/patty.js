import { Color, LatheGeometry, Vector2 } from "three";
import { calculateNoise, createMesh, createPaintedMaterial, sculptGeometry, smoothStep } from "./helpers";

const MEATS = {
  beef: { base: "#5b301b", dark: "#28130b", bumpiness: 0.05 },
  chicken: { base: "#d8933c", dark: "#96551a", bumpiness: 0.075 }, // Breaded.
  pork: { base: "#a35f3f", dark: "#5e2f1c", bumpiness: 0.045 },
  veggie: { base: "#7d7a37", dark: "#474a1d", bumpiness: 0.055 },
};
const HEIGHT = 0.26;
const RADIUS = 1.01;
const ROUNDED_EDGE = 0.1;
const SEED_STEP = 3.7;

/** Outline of a disc with a rounded edge: bottom face, edge and top face. */
function createPattyOutline() {
  const facePoints = 12;
  const edgePoints = 14;
  const faceRadius = RADIUS - ROUNDED_EDGE;
  const outline = [];
  for (let index = 0; index <= facePoints; index++) {
    outline.push(new Vector2((index / facePoints) * faceRadius, 0));
  }
  for (let index = 0; index <= edgePoints; index++) {
    const angle = -Math.PI / 2 + (index / edgePoints) * Math.PI;
    outline.push(
      new Vector2(faceRadius + Math.cos(angle) * ROUNDED_EDGE, HEIGHT / 2 + Math.sin(angle) * (HEIGHT / 2)),
    );
  }
  for (let index = facePoints; index >= 0; index--) {
    outline.push(new Vector2((index / facePoints) * faceRadius, HEIGHT));
  }
  return outline;
}

/** `position` makes two patties of the same meat look different. */
export function createPatty(meatCode, position) {
  const meat = MEATS[meatCode] ?? MEATS.beef;
  const seed = position * SEED_STEP;
  const base = new Color(meat.base);
  const dark = new Color(meat.dark);
  const geometry = sculptGeometry(new LatheGeometry(createPattyOutline(), 180), (point, color) => {
    const { x, y, z } = point;
    const noise =
      calculateNoise(x * 5 + seed, y * 9, z * 5) * 0.6 + calculateNoise(x * 13, y * 15 + seed, z * 13) * 0.4;
    const distance = Math.hypot(x, z);
    color.copy(base).lerp(dark, smoothStep(-0.1, 0.8, -noise));
    if (distance > 0.5) {
      const swelling = 1 + noise * meat.bumpiness * smoothStep(0.5, 0.95, distance);
      point.x *= swelling;
      point.z *= swelling;
    }
    point.y += noise * 0.022;
  });
  return { object: createMesh(geometry, createPaintedMaterial({ roughness: 0.62 })), height: HEIGHT - 0.01 };
}
