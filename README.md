# 🍔 ComoSapiens - Burger Order Management System

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)

## 💡 What is ComoSapiens?

**ComoSapiens** is a modern, full-stack burger ordering platform that transforms the way customers build their perfect meal. The application provides an intuitive interface for selecting bread types, meats, toppings, and drinks, with real-time price calculation and seamless order management—all powered by a robust REST API and persistent database storage.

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

## ✨ Key Features

- 🍞 **Custom Burger Builder** - Choose from various bread types, meats, toppings, and drinks
- 💰 **Real-time Price Calculation** - See your order total update as you make selections
- 📦 **Order Management** - Submit and track custom orders with persistent storage
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🔒 **Secure API** - Protected with Helmet.js and CORS configuration
- 💾 **Database Persistence** - All products and orders stored in SQLite database
- ⚡ **Fast & Lightweight** - Optimized performance with serverless database

## 📋 Prerequisites

Before running this application, make sure you have:
- **Node.js** (v14 or higher, tested on v24)
- **npm** (v6 or higher)

### 🐧 WSL/Linux Users (Node v17+)

If you're using Node.js v17 or higher on WSL/Linux, the client application includes the `--openssl-legacy-provider` flag to handle OpenSSL compatibility issues with older React applications.

## ⚡ Quick Start

Get ComoSapiens up and running in just a few commands:

```bash
# Clone the repository
git clone https://github.com/enekomb/ComoSapiens.git
cd ComoSapiens

# Install all dependencies (both API and Client)
npm run install-all

# Set up the database
cd api
npx prisma generate
npx prisma migrate dev
node prisma/seed.js
cd ..

# Start the application
npm run dev
```

🎉 **That's it!** Open your browser to `http://localhost:3000` and start building burgers!

## 📖 Detailed Installation & Usage

### Installation Options

#### Option 1: Consolidated Installation (Recommended)

Install dependencies for both API and Client with a single command:

```bash
# Clone the repository
git clone https://github.com/enekomb/ComoSapiens.git
cd ComoSapiens

# Install all dependencies
npm run install-all
```

#### Option 2: Manual Installation

```bash
# 1. Clone the repository
git clone https://github.com/enekomb/ComoSapiens.git
cd ComoSapiens

# 2. Backend Setup
cd api
npm install
cp .env.example .env

# 3. Database Setup
npx prisma generate
npx prisma migrate dev
node prisma/seed.js

# 4. Frontend Setup
cd ../client
npm install
```

### Running the Application

#### Option 1: Using Root Scripts (Recommended)

Start both servers from the root directory:

```bash
# Start both API and Client simultaneously
npm run dev

# Or start individually:
npm run start:api      # API server only (port 9000)
npm run start:client   # Client only (port 3000)

# Build for production
npm run build:client
```

> **Note for Windows users**: The `dev` script uses Unix-specific shell syntax (`concurrently`). It should work on Windows with Git Bash or WSL.

#### Option 2: Manual Startup

```bash
# Terminal 1 - API Server
cd api
npm start              # Runs on http://localhost:9000

# Terminal 2 - Client App
cd client
npm start              # Runs on http://localhost:3000
```

## 🔐 Environment Setup

### Environment Variables

The API uses environment variables for configuration. A template file is provided:

```bash
# Create your .env file from the template
cd api
cp .env.example .env
```

**`.env.example` includes:**
```env
# Database Configuration
DATABASE_URL="file:./dev.db"

# Server Configuration
PORT=9000
NODE_ENV=development
```

⚠️ **Important**: The `.env` file and `.db` files are excluded from Git via `.gitignore` to protect sensitive data.

## 🛠️ Project Evolution

ComoSapiens has undergone significant technical improvements to enhance maintainability and modern development practices:

### 🗃️ Database Migration: MongoDB → SQLite
- **Challenge**: Original implementation used MongoDB, which required additional infrastructure setup
- **Solution**: Migrated to SQLite with Prisma ORM for a lightweight, serverless database solution
- **Benefits**: 
  - Zero configuration required
  - Single file database (`.db`) 
  - Perfect for development and small-to-medium deployments
  - Type-safe database queries with Prisma

### 🌍 Internationalization: Spanish → English
- **Challenge**: Original codebase was written entirely in Spanish
- **Solution**: Complete refactoring of all code, comments, and variable names to English
- **Benefits**:
  - International collaboration-ready
  - Industry-standard codebase
  - Better alignment with documentation and community resources

These technical challenges demonstrate problem-solving capabilities, refactoring skills, and commitment to code quality and maintainability.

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
