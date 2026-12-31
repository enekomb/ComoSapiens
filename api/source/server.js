require("dotenv").config({ quiet: true });
const { PrismaClient } = require("@prisma/client");
const { createApp } = require("./app");

const port = Number(process.env.PORT ?? 9000);
const host = process.env.HOST ?? "127.0.0.1";

createApp(new PrismaClient()).listen(port, host, () => {
  console.log(`ComoSapiens API listening on http://${host}:${port}`);
});
