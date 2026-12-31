const express = require("express");
const helmet = require("helmet");
const logger = require("morgan");
const { buildOrder } = require("./order");

const LARGEST_BODY = "50kb";

function createRoutes(database) {
  const router = express.Router();

  router.get("/products", async (request, response, next) => {
    try {
      response.json(await database.product.findMany());
    } catch (error) {
      next(error);
    }
  });

  router.post("/orders", async (request, response, next) => {
    try {
      const { menus, total } = buildOrder(request.body.menus, await database.product.findMany());
      const order = await database.order.create({ data: { menus: JSON.stringify(menus), total } });
      response.status(201).json({ order: { id: order.id, createdAt: order.createdAt, total } });
    } catch (error) {
      next(error);
    }
  });

  return router;
}

/** Internal failures are logged, but the browser is not told the details. */
function handleError(error, request, response, next) {
  if (response.headersSent) {
    next(error);
    return;
  }
  const isRequestFault = error.status >= 400 && error.status < 500;
  if (!isRequestFault) console.error(error);
  const status = isRequestFault ? error.status : 500;
  response.status(status).json({ code: isRequestFault ? error.code : "unexpected" });
}

function createApp(database) {
  const app = express();
  app.use(helmet());
  app.use(logger(process.env.NODE_ENV === "production" ? "tiny" : "dev"));
  app.use(express.json({ limit: LARGEST_BODY }));
  // Behind nginx the address arrives without "/api"; in development, with it.
  app.use(["/api", "/"], createRoutes(database));
  app.use((request, response) => response.status(404).json({ code: "notFound" }));
  app.use(handleError);
  return app;
}

module.exports = { createApp };
