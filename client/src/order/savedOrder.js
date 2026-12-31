// The unfinished order is kept while the tab is open: reloading the page does not lose it.
import { createEmptyMenu, findMissingPart, fromProductIds, toProductIds } from "./menu";

const STORAGE_KEY = "comosapiens-order";

export function readSavedOrder(products) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY)) ?? {};
    const menus = (saved.menus ?? []).map((ids) => fromProductIds(ids, products));
    return {
      menus: menus.filter((menu) => !findMissingPart(menu)),
      currentMenu: fromProductIds(saved.currentMenu, products),
    };
  } catch {
    return { menus: [], currentMenu: createEmptyMenu() };
  }
}

export function saveOrder(menus, currentMenu) {
  const order = { menus: menus.map(toProductIds), currentMenu: toProductIds(currentMenu) };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    // Private browsing: the order simply lasts until the page is reloaded.
  }
}
