const express = require("express");
const router = express.Router();

router.post("/", async function (request, response) {
  const prisma = request.app.locals.prisma;
  const dataToInsert = request.body;
  
  try {
    // Convert objects to JSON strings for storage
    const saleData = {
      name: dataToInsert.name,
      bread: dataToInsert.bread ? JSON.stringify(dataToInsert.bread) : null,
      meat: dataToInsert.meat ? JSON.stringify(dataToInsert.meat) : null,
      toppings: dataToInsert.toppings ? JSON.stringify(dataToInsert.toppings) : null,
      drinks: dataToInsert.drinks ? JSON.stringify(dataToInsert.drinks) : null,
    };
    
    await prisma.sale.create({ data: saleData });
    console.log("Order registered successfully");
    response.send({
      message: "Order registered successfully",
    });
  } catch (err) {
    console.error(err);
    response.status(500).send({ message: "Error: database not loaded" });
  }
});

module.exports = router;
