# WSL Setup Guide for ComoSapiens

This guide provides step-by-step instructions for setting up the ComoSapiens project on WSL (Windows Subsystem for Linux) with Node.js v24.

## Issues Fixed

### 1. ✅ Nodemon Not Found
**Error**: `sh: 1: nodemon: not found`

**Solution**: Added `nodemon` to `devDependencies` in `/api/package.json`:
```json
"devDependencies": {
  "nodemon": "^3.1.0"
}
```

### 2. ✅ OpenSSL Compatibility (Node v17+)
**Error**: `ERR_OSSL_EVP_UNSUPPORTED`

**Solution**: Updated scripts in `/client/package.json` to include the OpenSSL legacy provider flag:
```json
"scripts": {
  "start": "NODE_OPTIONS=--openssl-legacy-provider react-scripts start",
  "build": "NODE_OPTIONS=--openssl-legacy-provider react-scripts build"
}
```

### 3. ✅ Consolidated Dependency Installation
**Issue**: No single command to install dependencies for both folders

**Solution**: Created root `/package.json` with helper scripts:
```json
"scripts": {
  "install:all": "npm install --prefix api && npm install --prefix client",
  "start:api": "npm start --prefix api",
  "start:client": "npm start --prefix client",
  "start:dev": "npm start --prefix api & npm start --prefix client",
  "build:client": "npm run build --prefix client"
}
```

## Quick Start Commands

### 1. Install All Dependencies
From the root directory:
```bash
npm run install:all
```

This will install dependencies in both `/api` and `/client` folders.

### 2. Setup Database (First Time Only)
```bash
cd api
npx prisma generate
npx prisma migrate dev
node prisma/seed.js
cd ..
```

### 3. Start Development Servers

**Option A: Start both servers simultaneously (WSL/Unix only)**
```bash
npm run start:dev
```

> **Note**: This command uses Unix shell syntax (`&`) and requires bash/sh. It works on WSL, Linux, and macOS, but not on Windows Command Prompt or PowerShell.

**Option B: Start servers individually**
```bash
# Terminal 1 - API Server
npm run start:api

# Terminal 2 - Client Server (in a new terminal)
npm run start:client
```

**Option C: Manual start (traditional way)**
```bash
# Terminal 1 - API Server
cd api
npm start

# Terminal 2 - Client Server (in a new terminal)
cd client
npm start
```

## Node.js v24 Compatibility

All scripts have been verified to work with Node.js v24:
- ✅ `--openssl-legacy-provider` flag is supported and not deprecated
- ✅ No deprecated flags are being used
- ✅ All dependencies are compatible

## Troubleshooting

### Still getting "nodemon: not found"?
Make sure you've installed dependencies:
```bash
cd api
npm install
```

Alternatively, install nodemon globally:
```bash
npm install -g nodemon
```

### OpenSSL errors persist?
1. Verify Node.js version: `node --version`
2. Check that the `NODE_OPTIONS` environment variable is set in the script
3. Try setting it manually before running:
   ```bash
   export NODE_OPTIONS=--openssl-legacy-provider
   npm start
   ```

### Port already in use?
If you get an error about ports 3000 or 9000 being in use:
```bash
# Kill processes on port 3000 (Client)
lsof -ti:3000 | xargs kill -9

# Kill processes on port 9000 (API)
lsof -ti:9000 | xargs kill -9
```

## Environment Variables

Create a `.env` file in the `/api` directory based on `.env.example`:
```bash
cd api
cp .env.example .env
```

Edit the `.env` file with your configuration if needed.

## Verification

After installation, verify everything works:

1. **API Server**: Should be running on `http://localhost:9000`
   ```bash
   curl http://localhost:9000/order
   ```

2. **Client**: Should be running on `http://localhost:3000`
   - Open your browser and navigate to `http://localhost:3000`

## Additional Resources

- [Node.js OpenSSL Legacy Provider](https://nodejs.org/api/cli.html#--openssl-legacy-provider)
- [Nodemon Documentation](https://nodemon.io/)
- [Create React App Documentation](https://create-react-app.dev/docs/getting-started/)

---

For more information, see the main [README.md](README.md)
