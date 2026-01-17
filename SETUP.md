# Setup Guide - Uzhamyon Payment Gateway

## Prerequisites

- Docker & Docker Compose installed
- Node.js 18+ (for local development)
- Git

## Quick Start with Docker

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd uzhamyon
   ```

2. **Set up environment variables:**

   Create a `.env` file in the root directory (optional, for worker Telegram credentials):
   ```env
   TELEGRAM_API_ID=your_api_id
   TELEGRAM_API_HASH=your_api_hash
   TELEGRAM_SESSION_STRING=your_session_string
   ```

3. **Start all services:**
   ```bash
   docker-compose up -d
   ```

4. **Verify services are running:**
   ```bash
   docker-compose ps
   ```

5. **Check logs:**
   ```bash
   docker-compose logs -f backend
   docker-compose logs -f worker
   ```

6. **Access the services:**
   - User App (TWA): http://localhost:8080
   - Admin Dashboard: http://admin.localhost:8080 (add to `/etc/hosts` or use browser extension)
   - API: http://api.localhost:8080 (add to `/etc/hosts` or use browser extension)

## Local Development Setup

### Backend

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   DATABASE_URL=postgresql://uzhamyon:uzhamyon_password@localhost:5432/uzhamyon
   PORT=3000
   NODE_ENV=development
   JWT_SECRET=your-secret-key
   CORS_ORIGIN=http://localhost:5173,http://localhost:5174
   ```

4. **Start PostgreSQL (if not using Docker):**
   ```bash
   docker-compose up -d postgres
   ```

5. **Database schema is automatically created via init.sql when PostgreSQL starts**

6. **Start development server:**
   ```bash
   npm run dev
   ```

### Frontend TWA

1. **Navigate to frontend-twa directory:**
   ```bash
   cd frontend-twa
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional):**
   ```env
   VITE_API_URL=http://api.localhost
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

### Frontend Admin

1. **Navigate to frontend-admin directory:**
   ```bash
   cd frontend-admin
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional):**
   ```env
   VITE_API_URL=http://api.localhost
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

### Worker

1. **Navigate to worker directory:**
   ```bash
   cd worker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   DATABASE_URL=postgresql://uzhamyon:uzhamyon_password@localhost:5432/uzhamyon
   TELEGRAM_API_ID=your_api_id
   TELEGRAM_API_HASH=your_api_hash
   TELEGRAM_SESSION_STRING=your_session_string
   NODE_ENV=development
   ```

4. **Get Telegram credentials:**
   - **API ID and API Hash:**
     - Go to https://my.telegram.org/apps
     - Log in with your phone number
     - Create a new application (or use existing)
     - Copy your `api_id` and `api_hash`
   
   - **Session String:**
     - Use the provided script: `cd worker && node generate-session.js`
     - Or use any Telegram client library to generate a session
     - The session string is a long base64 string that authenticates your bot

5. **Start worker:**
   ```bash
   npm run dev
   ```

## Database Setup

The database is automatically initialized when starting PostgreSQL via Docker Compose. The `docker/init.sql` script creates all necessary tables, indexes, and sample data.

To manually connect to the database:
```bash
docker-compose exec postgres psql -U uzhamyon -d uzhamyon
```

## Troubleshooting

### Port conflicts
If ports 8080, 3000, 5173, 5174, or 5432 are already in use, modify the port mappings in `docker-compose.yml`.
Note: Port 80 is changed to 8080 by default to avoid Windows permission issues.

### Host resolution issues
For `admin.localhost` and `api.localhost` to work:
- **Windows**: Add entries to `C:\Windows\System32\drivers\etc\hosts`:
  ```
  127.0.0.1 admin.localhost
  127.0.0.1 api.localhost
  ```
- **Linux/Mac**: Add entries to `/etc/hosts`:
  ```
  127.0.0.1 admin.localhost
  127.0.0.1 api.localhost
  ```

### Database connection errors
Ensure PostgreSQL container is healthy:
```bash
docker-compose ps postgres
docker-compose logs postgres
```

### Worker Telegram connection issues
- Verify `TELEGRAM_API_ID`, `TELEGRAM_API_HASH`, and `TELEGRAM_SESSION_STRING` are set correctly
- Check worker logs: `docker-compose logs worker`

## Building for Production

### Build all services:
```bash
docker-compose build
```

### Build specific service:
```bash
docker-compose build backend
docker-compose build frontend-twa
docker-compose build frontend-admin
docker-compose build worker
```

## Next Steps

1. Implement payment gateway integration (Uzcard/Humo)
2. Complete API endpoints for orders, services, and transactions
3. Implement order processing logic in the worker
4. Add authentication and authorization
5. Set up monitoring and logging
6. Configure SSL/TLS certificates for production
