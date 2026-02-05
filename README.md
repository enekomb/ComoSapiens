# 🍔 ComoSapiens - Burger Order Management System

A modern, full-stack web application for managing custom burger orders. ComoSapiens allows customers to build their perfect burger by choosing bread, meat, toppings, and drinks, with real-time price calculation and order tracking.

## 🚀 Tech Stack

### Backend
- **Node.js** + **Express.js** - REST API server
- **Prisma ORM** - Modern database toolkit
- **SQLite** - Lightweight, serverless database
- **Helmet** - Security middleware for HTTP headers
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React 17** - UI component library
- **React Router v6** - Client-side routing
- **CSS3** - Modern styling

## 📋 Prerequisites

Before running this application, make sure you have:
- **Node.js** (v14 or higher, tested on v24)
- **npm** (v6 or higher)

### 🐧 WSL/Linux Users (Node v17+)

If you're using Node.js v17 or higher on WSL/Linux, the client application includes the `--openssl-legacy-provider` flag to handle OpenSSL compatibility issues with older React applications.

## 🔧 Installation

### Option 1: Consolidated Installation (Recommended)

Install dependencies for both API and Client with a single command:

```bash
# Clone the repository
git clone https://github.com/enekomb/ComoSapiens.git
cd ComoSapiens

# Install all dependencies
npm run install:all
```

### Option 2: Manual Installation

### 1. Clone the repository
```bash
git clone https://github.com/enekomb/ComoSapiens.git
cd ComoSapiens
```

### 2. Backend Setup
```bash
cd api
npm install
cp .env.example .env
```

### 3. Database Setup
Initialize the database and seed with sample data:
```bash
npx prisma generate
npx prisma migrate dev
node prisma/seed.js
```

### 4. Frontend Setup
```bash
cd ../client
npm install
```

## 🎯 Usage

### Option 1: Using Root Scripts (Recommended)

Start both servers from the root directory:

```bash
# Start API server only
npm run start:api

# Start client only
npm run start:client

# Start both in development mode (runs in background)
# Note: This uses Unix/WSL shell syntax and requires bash/sh
npm run start:dev

# Build client for production
npm run build:client
```

> **Note for Windows users**: The `start:dev` script uses Unix-specific shell syntax (`&`). On Windows Command Prompt or PowerShell, use the individual `start:api` and `start:client` commands in separate terminals instead.

### Option 2: Manual Startup

### Starting the Backend Server
```bash
cd api
npm start
```
The API server will run on `http://localhost:9000`

### Starting the Frontend Application
```bash
cd client
npm start
```
The React app will run on `http://localhost:3000`

### Building for Production
```bash
cd client
npm run build
```

## 🐛 Troubleshooting

### nodemon: not found
If you encounter `sh: 1: nodemon: not found`, ensure dependencies are installed:
```bash
cd api
npm install
```

### ERR_OSSL_EVP_UNSUPPORTED (Node v17+)
The client scripts now include the `--openssl-legacy-provider` flag by default to handle OpenSSL compatibility with Node.js v17+. No additional configuration needed.

## 📁 Project Structure

```
ComoSapiens/
├── api/                    # Backend Express server
│   ├── prisma/            # Prisma schema and migrations
│   │   ├── schema.prisma  # Database schema
│   │   └── seed.js        # Database seed script
│   ├── routes/            # API routes
│   │   ├── order.js       # Product endpoints
│   │   └── sales.js       # Order endpoints
│   ├── app.js             # Express app configuration
│   └── .env.example       # Environment variables template
├── client/                 # Frontend React app
│   ├── public/            # Static assets
│   ├── src/               # React components
│   │   ├── main/          # Main application components
│   │   ├── error/         # Error handling components
│   │   └── App.js         # Root component
│   └── package.json       # Frontend dependencies
├── LICENSE                # ISC License
└── README.md             # This file
```

## 🔐 Security

This application implements several security best practices:

- **Environment Variables**: Sensitive configuration data (database URLs, API keys) are stored in `.env` files that are never committed to the repository
- **Helmet.js**: Protects against common web vulnerabilities by setting secure HTTP headers
- **CORS**: Configured to allow cross-origin requests only from trusted sources
- **Input Validation**: All user inputs are validated before processing
- **SQL Injection Protection**: Prisma ORM provides parameterized queries to prevent SQL injection attacks

⚠️ **Important**: Never commit your `.env` file. Always use `.env.example` as a template and keep your actual credentials private.

## 🌟 Features

- **Custom Burger Builder**: Choose from various bread types, meats, toppings, and drinks
- **Real-time Price Calculation**: See your order total update as you make selections
- **Order Management**: Submit and track custom orders
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Database Persistence**: All products and orders are stored in a SQLite database

## 🛠 API Endpoints

### Products
- `GET /order` - Retrieve all available products (bread, meat, toppings, drinks)

### Orders
- `POST /sales` - Create a new order

## 📝 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

Copyright (c) 2026 Eneko Mombela

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 👨‍💻 Author

**Eneko Mombela**
- GitHub: [@enekomb](https://github.com/enekomb)

---

Made with ❤️ and 🍔
