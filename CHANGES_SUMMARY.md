# Summary of Changes - WSL Startup Fixes

## Overview
Fixed startup issues for ComoSapiens project running on WSL with Node.js v24.

## Files Modified

### 1. `/api/package.json`
**Change**: Added `nodemon` to `devDependencies`

```json
"devDependencies": {
  "nodemon": "^3.1.0"
}
```

**Reason**: The start script uses `nodemon` but it wasn't listed as a dependency, causing "nodemon: not found" error.

### 2. `/client/package.json`
**Change**: Updated start and build scripts with OpenSSL legacy provider flag

```json
"scripts": {
  "start": "NODE_OPTIONS=--openssl-legacy-provider react-scripts start",
  "build": "NODE_OPTIONS=--openssl-legacy-provider react-scripts build",
  "test": "react-scripts test",
  "eject": "react-scripts eject"
}
```

**Reason**: Node.js v17+ changed OpenSSL defaults. React Scripts 4.0.3 uses older crypto APIs that require the legacy provider flag to work with modern Node versions.

### 3. `/package.json` (New File)
**Change**: Created root package.json with consolidated scripts

```json
{
  "name": "comosapiens",
  "version": "1.0.0",
  "description": "Burger Order Management System",
  "private": true,
  "scripts": {
    "install:all": "npm install --prefix api && npm install --prefix client",
    "start:api": "npm start --prefix api",
    "start:client": "npm start --prefix client",
    "start:dev": "npm start --prefix api & npm start --prefix client",
    "build:client": "npm run build --prefix client"
  }
}
```

**Reason**: Provides convenience scripts to manage both API and Client from the root directory.

### 4. `/README.md`
**Change**: Updated with:
- WSL/Linux-specific prerequisites note
- Consolidated installation instructions
- Root-level script usage examples
- Troubleshooting section for common WSL issues

### 5. `/WSL_SETUP.md` (New File)
**Change**: Created comprehensive WSL setup guide with:
- Detailed explanation of each issue and fix
- Step-by-step installation instructions
- Multiple startup options
- Troubleshooting section
- Verification steps

## Terminal Commands to Use

### First-time Setup
```bash
# Clone and enter repository
git clone https://github.com/enekomb/ComoSapiens.git
cd ComoSapiens

# Install all dependencies
npm run install:all

# Setup database (API only)
cd api
npx prisma generate
npx prisma migrate dev
node prisma/seed.js
cd ..
```

### Running the Application
```bash
# Option 1: Run both servers (recommended for development)
npm run start:dev

# Option 2: Run servers individually
npm run start:api      # Terminal 1
npm run start:client   # Terminal 2

# Option 3: Manual start (traditional way)
cd api && npm start    # Terminal 1
cd client && npm start # Terminal 2
```

### Building for Production
```bash
npm run build:client
```

## Node.js v24 Compatibility
✅ All flags and dependencies verified compatible with Node.js v24
✅ `--openssl-legacy-provider` flag is supported and not deprecated
✅ No deprecated flags are being used in any scripts

## Testing Performed
- ✅ JSON syntax validation for all package.json files
- ✅ Verified nodemon installation (v3.1.11)
- ✅ Verified react-scripts installation (v4.0.3)
- ✅ Confirmed `--openssl-legacy-provider` flag availability in Node v24
- ✅ Tested consolidated install script (`npm run install:all`)
- ✅ Verified nodemon command availability

## Security Notes
- No new security vulnerabilities introduced
- Existing vulnerabilities in dependencies are pre-existing (from old react-scripts 4.0.3 and other legacy packages)
- Consider upgrading to newer versions of React and React Scripts in the future for better security

## Additional Notes
- The OpenSSL flag is only needed for the client (React app), not the API
- The API server uses nodemon for hot-reloading during development
- For production, consider using `npm run node` in the API folder instead of `npm start`
- WSL-specific: The `NODE_OPTIONS` environment variable syntax works on Linux/WSL/Mac but would need adjustment for Windows CMD/PowerShell
