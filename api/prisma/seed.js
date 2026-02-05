const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.sale.deleteMany({});
  await prisma.product.deleteMany({});

  // Seed products
  const products = [
    // Bread
    {
      name: "White Bread",
      type: "bread",
      price: 1.0,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029645864288266/pan_blanco.png",
    },
    {
      name: "Whole Wheat Bread",
      type: "bread",
      price: 1.5,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029645608644678/pan_integral.png",
    },
    // Meat
    {
      name: "Beef",
      type: "meat",
      price: 3.0,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029645352812544/carne_de_vaca.png",
    },
    {
      name: "Chicken",
      type: "meat",
      price: 2.5,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029645092782080/carne_de_pollo.png",
    },
    {
      name: "Pork",
      type: "meat",
      price: 2.8,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029644874326066/carne_de_cerdo.png",
    },
    // Toppings
    {
      name: "Lettuce",
      type: "toppings",
      price: 0.5,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029644610076692/lechuga.png",
    },
    {
      name: "Tomato",
      type: "toppings",
      price: 0.5,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029644367417354/tomate.png",
    },
    {
      name: "Cheese",
      type: "toppings",
      price: 0.8,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029644120559636/queso.png",
    },
    {
      name: "Onion",
      type: "toppings",
      price: 0.4,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029643877904444/cebolla.png",
    },
    // Drinks
    {
      name: "Water",
      type: "drinks",
      price: 1.0,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029643630854154/agua.png",
    },
    {
      name: "Soda",
      type: "drinks",
      price: 1.5,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029643370807326/refresco.png",
    },
    {
      name: "Juice",
      type: "drinks",
      price: 2.0,
      img: "https://cdn.discordapp.com/attachments/898476027913859132/916029643114774548/zumo.png",
    },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
