// Rules of an order. The browser only sends the ids of the products: their names and prices always
// come from the catalogue kept by the server.
const PRODUCT_TYPE_BY_FIELD = {
  bread: "bread",
  meats: "meat",
  toppings: "toppings",
  sauces: "sauces",
  sides: "sides",
  drinks: "drinks",
  dessert: "dessert",
};
const MAX_PRODUCTS_BY_FIELD = {
  bread: 1,
  meats: 3,
  toppings: 15,
  sauces: 10,
  sides: 10,
  drinks: 10,
  dessert: 10,
};
const MAX_MENUS = 20;

/** An order that breaks the rules. The client translates `code` for the visitor. */
class OrderError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
    this.status = 400;
  }
}

function findChosenProducts(menu, field, productsById) {
  const ids = menu?.[field] ?? [];
  if (!Array.isArray(ids) || ids.length > MAX_PRODUCTS_BY_FIELD[field]) throw new OrderError("invalidMenu");
  return ids.map((id) => {
    const product = productsById.get(id);
    if (product?.type !== PRODUCT_TYPE_BY_FIELD[field]) throw new OrderError("unknownProduct");
    return product;
  });
}

/** Prices are added in cents, so that 0.1 + 0.2 is exactly 0.3. */
function buildMenu(menu, productsById) {
  const chosenByField = Object.fromEntries(
    Object.keys(PRODUCT_TYPE_BY_FIELD).map((field) => [field, findChosenProducts(menu, field, productsById)]),
  );
  const { bread, meats, toppings } = chosenByField;
  const hasFilling = meats.length > 0 || toppings.length > 0;
  if (bread.length === 0 || !hasFilling) throw new OrderError("incompleteBurger");

  const products = Object.values(chosenByField).flat();
  return {
    products: products.map((product) => product.code),
    cents: products.reduce((sum, product) => sum + Math.round(product.price * 100), 0),
  };
}

function buildOrder(menus, catalogue) {
  if (!Array.isArray(menus) || menus.length === 0) throw new OrderError("emptyOrder");
  if (menus.length > MAX_MENUS) throw new OrderError("tooManyMenus");

  const productsById = new Map(catalogue.map((product) => [product.id, product]));
  const builtMenus = menus.map((menu) => buildMenu(menu, productsById));
  const totalCents = builtMenus.reduce((sum, menu) => sum + menu.cents, 0);
  return {
    menus: builtMenus.map(({ products, cents }) => ({ products, total: cents / 100 })),
    total: totalCents / 100,
  };
}

module.exports = { buildOrder };
