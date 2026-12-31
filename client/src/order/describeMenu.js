import { getLocale } from "../i18n/language";
import { TEXTS } from "../i18n/texts";
import { BURGER_FILLINGS, EXTRAS, listProducts } from "./menu";

export function getProductName(product, translate) {
  const name = TEXTS.products[product.code];
  return name ? translate(name) : product.code;
}

export function formatPrice(amount) {
  return amount.toLocaleString(getLocale(), { style: "currency", currency: "EUR" });
}

/** "Beef ×2, Cheese" */
function listNames(products, translate) {
  const amountByName = new Map();
  for (const product of products) {
    const name = getProductName(product, translate);
    amountByName.set(name, (amountByName.get(name) ?? 0) + 1);
  }
  return [...amountByName].map(([name, amount]) => (amount > 1 ? `${name} ×${amount}` : name)).join(", ");
}

/** A sentence for the burger and another for what goes with it. */
export function describeMenu(menu, translate) {
  const bread = getProductName(menu.bread, translate).toLowerCase();
  const ingredients = listNames(listProducts(menu, BURGER_FILLINGS), translate).toLowerCase();
  return {
    burger: translate(ingredients ? TEXTS.burger.described : TEXTS.burger.plain, { bread, ingredients }),
    extras: listNames(listProducts(menu, EXTRAS), translate),
  };
}
