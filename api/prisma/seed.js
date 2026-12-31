const { PrismaClient } = require("@prisma/client");

const CATALOGUE = {
  bread: [
    { code: "white-bread", price: 1.0, emoji: "🍞" },
    { code: "wholemeal-bread", price: 1.3, emoji: "🥖" },
    { code: "brioche-bread", price: 1.6, emoji: "🥯" },
    { code: "sesame-bread", price: 1.4, emoji: "🫓" },
    { code: "gluten-free-bread", price: 1.8, emoji: "🌾" },
  ],
  meat: [
    { code: "beef", price: 3.0, emoji: "🥩" },
    { code: "chicken", price: 2.5, emoji: "🍗" },
    { code: "pork", price: 2.8, emoji: "🥓" },
    { code: "veggie", price: 2.6, emoji: "🧆" },
  ],
  toppings: [
    { code: "lettuce", price: 0.5, emoji: "🥬" },
    { code: "tomato", price: 0.5, emoji: "🍅" },
    { code: "cheese", price: 0.8, emoji: "🧀" },
    { code: "onion", price: 0.4, emoji: "🧅" },
    { code: "pickles", price: 0.5, emoji: "🥒" },
    { code: "mushrooms", price: 0.7, emoji: "🍄" },
    { code: "egg", price: 0.9, emoji: "🍳" },
    { code: "avocado", price: 1.0, emoji: "🥑" },
    { code: "jalapeno", price: 0.6, emoji: "🌶️" },
  ],
  sauces: [
    { code: "mayonnaise", price: 0.3, emoji: "🫙" },
    { code: "aioli", price: 0.3, emoji: "🧄" },
    { code: "truffle", price: 0.6, emoji: "🍄" },
    { code: "ketchup", price: 0.3, emoji: "🥫" },
    { code: "barbecue", price: 0.4, emoji: "🍖" },
    { code: "mustard", price: 0.3, emoji: "🌭" },
    { code: "hot-sauce", price: 0.4, emoji: "🔥" },
  ],
  sides: [
    { code: "fries", price: 2.5, emoji: "🍟" },
    { code: "sweet-potato-fries", price: 3.0, emoji: "🍠" },
    { code: "beef-nachos", price: 4.0, emoji: "🧆" },
    { code: "onion-rings", price: 3.0, emoji: "🧅" },
  ],
  drinks: [
    { code: "water", price: 1.0, emoji: "💧" },
    { code: "soft-drink", price: 1.5, emoji: "🥤" },
    { code: "juice", price: 2.0, emoji: "🧃" },
    { code: "beer", price: 2.2, emoji: "🍺" },
    { code: "milkshake", price: 2.5, emoji: "🥛" },
  ],
  dessert: [
    { code: "brownie", price: 3.0, emoji: "🍫" },
    { code: "ice-cream", price: 2.5, emoji: "🍨" },
    { code: "cheesecake", price: 3.5, emoji: "🍰" },
    { code: "cookie", price: 1.5, emoji: "🍪" },
    { code: "donut", price: 2.0, emoji: "🍩" },
  ],
};

async function seedCatalogue(database) {
  const products = Object.entries(CATALOGUE).flatMap(([type, items]) =>
    items.map((item) => ({ ...item, type })),
  );
  // Updating by code keeps the ids that open tabs have already received.
  for (const product of products) {
    await database.product.upsert({ where: { code: product.code }, create: product, update: product });
  }
  console.log(`The catalogue has ${products.length} products.`);
}

const database = new PrismaClient();
seedCatalogue(database)
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => database.$disconnect());
