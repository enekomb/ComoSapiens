import { createBottomBun, createTopBun } from "./buns";
import { createPatty } from "./patty";
import { createSauce } from "./sauce";
import { TOPPING_CREATORS } from "./toppings";

/**
 * Layers of the burger from bottom to top, in the order in which a real one is built.
 * `id` tells each layer apart, so that only the new ones are created and animated.
 * `create` returns the 3D object and the height it takes up.
 */
export function listLayers({ bread, meats, toppings, sauces }) {
  const createToppingLayers = (isIncluded) =>
    toppings
      .filter(({ code }) => code in TOPPING_CREATORS && isIncluded(code))
      .map(({ code }) => ({ id: `topping:${code}`, create: TOPPING_CREATORS[code] }));

  const layers = [
    ...createToppingLayers((code) => code === "lettuce"),
    ...meats.map(({ code }, position) => ({
      id: `meat:${position}:${code}`,
      create: () => createPatty(code, position),
    })),
    ...createToppingLayers((code) => code === "cheese"),
    ...createToppingLayers((code) => code !== "lettuce" && code !== "cheese"),
    ...sauces.map(({ code }, position) => ({
      id: `sauce:${code}`,
      create: () => createSauce(code, position),
    })),
  ];
  if (!bread) return layers;
  return [
    { id: `bottom:${bread.code}`, create: () => createBottomBun(bread.code) },
    ...layers,
    { id: `top:${bread.code}`, create: () => createTopBun(bread.code) },
  ];
}
