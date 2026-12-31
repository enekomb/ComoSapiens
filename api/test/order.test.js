const assert = require("node:assert");
const { test } = require("node:test");
const { buildOrder } = require("../source/order");

const BREAD = 1;
const BEEF = 2;
const CHEESE = 3;
const WATER = 4;
const CATALOGUE = [
  { id: BREAD, code: "white-bread", type: "bread", price: 1.1 },
  { id: BEEF, code: "beef", type: "meat", price: 3 },
  { id: CHEESE, code: "cheese", type: "toppings", price: 0.8 },
  { id: WATER, code: "water", type: "drinks", price: 1 },
];

function assertRejected(menus, code) {
  assert.throws(() => buildOrder(menus, CATALOGUE), { status: 400, code });
}

test("the total comes from the catalogue, not from the browser", () => {
  const cheeseburger = { bread: [BREAD], meats: [BEEF, BEEF], toppings: [CHEESE], total: 0 };
  const order = buildOrder([cheeseburger, { bread: [BREAD], toppings: [CHEESE] }], CATALOGUE);
  assert.equal(order.total, 9.8);
  assert.deepEqual(order.menus[1], { products: ["white-bread", "cheese"], total: 1.9 });
});

test("an order needs at least one menu and accepts twenty at most", () => {
  assertRejected(undefined, "emptyOrder");
  assertRejected([], "emptyOrder");
  assertRejected(Array(21).fill({ bread: [BREAD], meats: [BEEF] }), "tooManyMenus");
});

test("a burger needs bread and a filling", () => {
  assertRejected([{}], "incompleteBurger");
  assertRejected([null], "incompleteBurger");
  assertRejected([{ bread: [BREAD], drinks: [WATER] }], "incompleteBurger");
  assertRejected([{ meats: [BEEF] }], "incompleteBurger");
});

test("made-up or misplaced products are rejected", () => {
  assertRejected([{ bread: [BEEF], meats: [BEEF] }], "unknownProduct");
  assertRejected([{ bread: [BREAD], meats: [99] }], "unknownProduct");
  assertRejected([{ bread: [BREAD], meats: [BEEF, BEEF, BEEF, BEEF] }], "invalidMenu");
  assertRejected([{ bread: "1", meats: [BEEF] }], "invalidMenu");
});
