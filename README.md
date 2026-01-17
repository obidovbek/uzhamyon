# Uzhamyon Payment Gateway

A production-ready payment gateway system for Uzbekistan that enables users to pay for digital services (Telegram Premium, ChatGPT, etc.) using local payment methods (Uzcard/Humo).

## Architecture

This is a monorepo containing multiple microservices:

- **Backend API** - Node.js + Express + Sequelize
- **Frontend TWA** - React + Vite + TailwindCSS (Telegram Web App)
- **Frontend Admin** - React + Vite + Ant Design (Admin Dashboard)
- **Worker** - Node.js + GramJS (Telegram automation service)

## Prerequisites

- Docker & Docker Compose
- Node.js 18+ (for local development)
- PostgreSQL 15 (via Docker)

## Quick Start

1. **Clone and navigate to the project:**
   ```bash
   cd uzhamyon
   ```

2. **Start all services with Docker Compose:**
   ```bash
   docker-compose up -d
   ```

3. **Access the services:**
   - User App (TWA): http://localhost:8080
   - Admin Dashboard: http://admin.localhost:8080
   - API: http://api.localhost:8080

## Development

### Local Development Setup

1. **Install dependencies for each service:**
   ```bash
   cd backend && npm install
   cd ../frontend-twa && npm install
   cd ../frontend-admin && npm install
   cd ../worker && npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.example` files in each service directory
   - Configure database connection, Telegram credentials, etc.

3. **Start services individually:**
   - Backend: `cd backend && npm run dev`
   - Frontend TWA: `cd frontend-twa && npm run dev`
   - Frontend Admin: `cd frontend-admin && npm run dev`
   - Worker: `cd worker && npm run dev`

### Database Setup

The database is automatically initialized via Docker Compose. For manual setup:

```bash
# Connect to PostgreSQL container
docker-compose exec postgres psql -U uzhamyon -d uzhamyon

# Database schema is managed via init.sql in docker/init.sql
```

## Project Structure

```
uzhamyon/
├── backend/          # Node.js API (Express + Sequelize)
├── frontend-twa/     # User Telegram Web App (React + Tailwind)
├── frontend-admin/   # Admin Dashboard (React + Ant Design)
├── worker/           # GramJS Userbot service
├── docker/           # Nginx config and Dockerfiles
├── docker-compose.yml
├── PROJECT_SPECS.md  # Detailed project specifications
├── DB_SCHEMA.md      # Database schema documentation
└── README.md         # This file
```

## Environment Variables

Each service requires its own `.env` file. See `.env.example` in each service directory for required variables.

### Backend
- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - API server port (default: 3000)
- `JWT_SECRET` - JWT secret for authentication

### Worker
- `TELEGRAM_API_ID` - Telegram API ID
- `TELEGRAM_API_HASH` - Telegram API Hash
- `TELEGRAM_SESSION_STRING` - Telegram session string
- `DATABASE_URL` - PostgreSQL connection string

#### How to Get Telegram API Credentials:

1. **Get API ID and API Hash:**
   - Go to https://my.telegram.org/apps
   - Log in with your phone number
   - Create a new application (or use existing)
   - Copy your `api_id` and `api_hash`

2. **Generate Session String:**
   - Option A: Use a simple script (recommended for testing):
     ```bash
     # Create a file: generate-session.js
     # Install: npm install telegram
     # Run: node generate-session.js
     ```
   - Option B: Use an existing Telegram client library to generate a session
   - Option C: Use online tools (be cautious with security)
   
   The session string will look like: `1BVtsOHwBu2...` (long base64 string)

3. **Add to `.env` file:**
   ```env
   TELEGRAM_API_ID=12345678
   TELEGRAM_API_HASH=abcdef1234567890abcdef1234567890
   TELEGRAM_SESSION_STRING=1BVtsOHwBu2...
   ```

## API Documentation

API endpoints are available at `http://api.localhost/api/docs` (when Swagger is configured).

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Proprietary - All rights reserved
