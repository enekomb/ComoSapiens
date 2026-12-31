/**
 * Steps to build a burger, in order. `field` is the part of the menu that the step fills in and
 * `productType`, the products of the catalogue it offers.
 */
export const ORDER_STEPS = [
  { path: "/bread", field: "bread", productType: "bread", emoji: "🍞" },
  { path: "/meat", field: "meats", productType: "meat", emoji: "🥩", limit: 3 },
  { path: "/toppings", field: "toppings", productType: "toppings", emoji: "🥬" },
  { path: "/sauces", field: "sauces", productType: "sauces", emoji: "🥫" },
  { path: "/sides", field: "sides", productType: "sides", emoji: "🍟" },
  { path: "/drinks", field: "drinks", productType: "drinks", emoji: "🥤" },
  { path: "/dessert", field: "dessert", productType: "dessert", emoji: "🍰" },
];

export const FIRST_STEP_PATH = ORDER_STEPS[0].path;
export const CART_PATH = "/cart";
export const CHECKOUT_PATH = "/checkout";
export const PATH_TO_FIX = { bread: "/bread", filling: "/meat" };
