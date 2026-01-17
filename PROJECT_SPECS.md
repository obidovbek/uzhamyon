# Uzhamyon Payment Gateway System - Project Specifications

## Overview

Uzhamyon is a payment gateway system that enables users in Uzbekistan to pay for digital services using local payment methods (Uzcard/Humo). The system processes payments and either:
1. **Automates service delivery** via Telegram Premium gifting using a Worker service (GramJS/MTProto)
2. **Queues credentials** for manual fulfillment of services like ChatGPT

## Architecture

### System Components

1. **Backend API** (`/backend`)
   - Node.js + Express
   - Sequelize for database management
   - RESTful API endpoints
   - Handles payment processing, order management, and service fulfillment

2. **Frontend TWA** (`/frontend-twa`)
   - React + Vite
   - TailwindCSS for styling
   - Telegram Web App SDK integration
   - User-facing payment interface

3. **Frontend Admin** (`/frontend-admin`)
   - React + Vite
   - Ant Design components
   - Admin dashboard for managing orders, services, and transactions

4. **Worker Service** (`/worker`)
   - Node.js service using GramJS (MTProto)
   - Connects to Telegram via session string
   - Automates Telegram Premium gifting
   - Processes queued orders for automated services

5. **Infrastructure**
   - PostgreSQL 15 database
   - Nginx reverse proxy
   - Docker & Docker Compose orchestration

### Payment Flow

1. User selects a service (e.g., Telegram Premium, ChatGPT)
2. User initiates payment via Uzcard/Humo
3. Payment is processed and transaction recorded
4. Order is created with status "pending"
5. For automated services (Telegram Premium):
   - Worker picks up the order
   - Worker uses GramJS to gift Premium to the user's Telegram account
   - Order status updated to "completed"
6. For manual services (ChatGPT):
   - Order is queued for admin fulfillment
   - Admin provides credentials via admin dashboard
   - Order status updated to "completed"

### Service Types

- **Automated Services**: Services that can be fulfilled automatically (e.g., Telegram Premium)
- **Manual Services**: Services requiring manual credential provisioning (e.g., ChatGPT accounts)

## Technology Stack

- **Backend**: Node.js, Express, Sequelize, PostgreSQL
- **Frontend TWA**: React, Vite, TailwindCSS, @twa-dev/sdk
- **Frontend Admin**: React, Vite, Ant Design
- **Worker**: Node.js, GramJS (MTProto)
- **Infrastructure**: Docker, Docker Compose, Nginx, PostgreSQL 15

## Network Architecture

- `localhost:8080` → Frontend TWA (User interface)
- `admin.localhost:8080` → Frontend Admin (Admin dashboard)
- `api.localhost:8080` → Backend API

All services communicate via Docker network, with Nginx routing external traffic.
