# ComoSapiens

**Order a burger and watch it being built in 3D.**

CODE4JOBS · January 2022 · Solo · React, Three.js, Express, Prisma, SQLite · In Spanish, Basque and English

![Choosing the toppings, with the burger in 3D next to them](.github/cover.webp)

## The idea

A burger place where you build your own step by step: bun (gluten-free too), up to three patties, extras, sauces, sides, drink and
dessert. The dull part of these sites is that you choose from a list and have to imagine the result. Here you watch it grow.

## The burger

Each ingredient is a layer with its own height and shape. When you add it, it drops into place and the ones above move up. You can
spin it while you choose. There are no 3D files: the code in `client/src/burger3d/` makes every shape.

The order is worked out again on the server, with the prices in the database. You can print the receipt at the end.

It is a demo: no burger is delivered, nothing is charged, and personal details never leave the browser.

## Try it

You only need [Docker](https://docs.docker.com/get-started/get-docker/): Docker Desktop on Windows and macOS, or Docker Engine on Linux.

```bash
git clone https://github.com/enekomb/ComoSapiens.git
cd ComoSapiens
docker compose up
```

The first time it takes a few minutes. Then open <http://localhost:8080>. Nobody will charge you for the burger. `docker compose down -v` deletes everything.

Is port 8080 busy? `PORT=9090 docker compose up`. It is made to try it on your computer: before putting it on the internet, limit the
requests that each visitor can make.

## Without Docker

Node.js 18 or later is needed. On Windows, write it in [WSL](https://learn.microsoft.com/windows/wsl/install) or in Git Bash.

```bash
npm install
npm run install:all
cp api/.env.example api/.env
cd api && npm run db:generate && npm run db:migrate && npm run db:seed && cd ..
npm run dev
```

The API listens on `http://localhost:9000` and the client on `http://localhost:3000`.

To test it:

```bash
npm test
```

## API

| Method | Address     | Answer                                                |
| ------ | ----------- | ----------------------------------------------------- |
| `GET`  | `/products` | The catalogue                                         |
| `POST` | `/orders`   | Saves an order and returns its number, date and total |

Errors carry a `code`, such as `incompleteBurger`, that the client translates.

## The code

```
api/
  source/        server: the catalogue and the orders
  prisma/        database and catalogue
  test/          tests of the orders
client/src/
  burger3d/      the burger, layer by layer
  order/         one file for each step, the cart and the receipt
  i18n/          texts and language switch
docker/          how the containers start
```

---

Since the bootcamp I have gone over it with the help of AI (Claude Code).

[ISC](LICENSE) · Eneko Muñoz Bordona
