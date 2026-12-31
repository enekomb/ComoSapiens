#!/bin/sh
# Prepares the database and the catalogue, and starts the server.
set -eu

npx prisma migrate deploy
node prisma/seed.js
exec node source/server.js
