// A menu is a burger with its sides, drinks and dessert. These functions never change it.

/** Every field of a menu but the bread, which is a single product, is a list of products. */
export const LIST_FIELDS = ["meats", "toppings", "sauces", "sides", "drinks", "dessert"];
export const BURGER_FILLINGS = ["meats", "toppings", "sauces"];
export const EXTRAS = ["sides", "drinks", "dessert"];

function mapListFields(createValue) {
  return Object.fromEntries(LIST_FIELDS.map((field) => [field, createValue(field)]));
}

export function createEmptyMenu() {
  return { bread: undefined, ...mapListFields(() => []) };
}

export function listProducts(menu, fields) {
  return fields.flatMap((field) => menu[field]);
}

/** Prices are added in cents, so that 0.1 + 0.2 is exactly 0.3. */
export function calculateMenuTotal(menu) {
  const products = [menu.bread, ...listProducts(menu, LIST_FIELDS)].filter(Boolean);
  const cents = products.reduce((sum, product) => sum + Math.round(product.price * 100), 0);
  return cents / 100;
}

export function calculateOrderTotal(menus) {
  const cents = menus.reduce((sum, menu) => sum + Math.round(calculateMenuTotal(menu) * 100), 0);
  return cents / 100;
}

/** What is still needed to have a burger: "bread", "filling", or null if it can be ordered. */
export function findMissingPart(menu) {
  if (!menu.bread) return "bread";
  if (!menu.meats.length && !menu.toppings.length) return "filling";
  return null;
}

/** Only the ids: that is what the server receives and what the tab remembers. */
export function toProductIds(menu) {
  return {
    bread: menu.bread ? [menu.bread.id] : [],
    ...mapListFields((field) => menu[field].map((product) => product.id)),
  };
}

/** Rebuilds a saved menu with today's prices. Products no longer in the catalogue are dropped. */
export function fromProductIds(savedIds, products) {
  const findProducts = (field) => {
    const ids = Array.isArray(savedIds?.[field]) ? savedIds[field] : [];
    return ids.map((id) => products.find((product) => product.id === id)).filter(Boolean);
  };
  return { bread: findProducts("bread")[0], ...mapListFields(findProducts) };
}

export function countProduct(menu, field, product) {
  return [menu[field]].flat().filter((chosen) => chosen?.id === product.id).length;
}

export function removeLastOf(menu, field, product) {
  const position = menu[field].map((chosen) => chosen.id).lastIndexOf(product.id);
  return { ...menu, [field]: menu[field].filter((_, index) => index !== position) };
}

/**
 * Adds a product as each step allows: the bread is replaced, the meat can be repeated up to
 * `limit` times, and anything else is taken off when chosen again.
 */
export function toggleProduct(menu, { field, limit }, product) {
  if (field === "bread") return { ...menu, bread: product };
  if (limit) {
    return menu[field].length < limit ? { ...menu, [field]: [...menu[field], product] } : menu;
  }
  if (countProduct(menu, field, product) > 0) return removeLastOf(menu, field, product);
  return { ...menu, [field]: [...menu[field], product] };
}
