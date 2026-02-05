const express = require("express");
const router = express.Router();

router.get("/", async function (request, response) {
  const prisma = request.app.locals.prisma;
  try {
    const data = await prisma.product.findMany();
    response.send(data);
  } catch (err) {
    console.error(err);
    response.status(500).send({ message: "Error: " + err });
  }
});

module.exports = router;
