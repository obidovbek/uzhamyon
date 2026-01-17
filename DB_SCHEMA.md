# Database Schema - Uzhamyon Payment Gateway

## Overview

PostgreSQL 15 database schema for the Uzhamyon payment gateway system.

## Tables

### 1. `users`

Stores user information from Telegram Web App.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique user identifier |
| `telegram_id` | BIGINT | UNIQUE, NOT NULL | Telegram user ID |
| `username` | VARCHAR(255) | NULLABLE | Telegram username |
| `first_name` | VARCHAR(255) | NULLABLE | User's first name |
| `last_name` | VARCHAR(255) | NULLABLE | User's last name |
| `language_code` | VARCHAR(10) | NULLABLE | Telegram language code |
| `created_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Account creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Last update timestamp |

### 2. `services`

Stores available digital services.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique service identifier |
| `name` | VARCHAR(255) | NOT NULL | Service name (e.g., "Telegram Premium", "ChatGPT Plus") |
| `description` | TEXT | NULLABLE | Service description |
| `price_uzs` | DECIMAL(10, 2) | NOT NULL | Price in Uzbekistani Som |
| `is_automated` | BOOLEAN | DEFAULT false, NOT NULL | Whether service is automated (true) or manual (false) |
| `is_active` | BOOLEAN | DEFAULT true, NOT NULL | Whether service is currently available |
| `created_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Service creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Last update timestamp |

### 3. `orders`

Stores user orders for services.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique order identifier |
| `user_id` | UUID | FOREIGN KEY (users.id), NOT NULL | Reference to user |
| `service_id` | UUID | FOREIGN KEY (services.id), NOT NULL | Reference to service |
| `status` | VARCHAR(50) | DEFAULT 'pending', NOT NULL | Order status: 'pending', 'processing', 'completed', 'failed', 'cancelled' |
| `amount_uzs` | DECIMAL(10, 2) | NOT NULL | Order amount in UZS |
| `telegram_username` | VARCHAR(255) | NULLABLE | Target Telegram username (for automated services) |
| `created_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Order creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Last update timestamp |

### 4. `order_credentials`

Stores credentials for manual service fulfillment (e.g., ChatGPT accounts).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique credential identifier |
| `order_id` | UUID | FOREIGN KEY (orders.id), UNIQUE, NOT NULL | Reference to order |
| `username` | VARCHAR(255) | NULLABLE | Credential username |
| `password` | VARCHAR(255) | NULLABLE | Credential password (encrypted) |
| `email` | VARCHAR(255) | NULLABLE | Credential email |
| `additional_data` | JSONB | NULLABLE | Additional credential information |
| `fulfilled_by` | UUID | NULLABLE | Admin user ID who fulfilled the order |
| `fulfilled_at` | TIMESTAMP | NULLABLE | Fulfillment timestamp |
| `created_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Credential creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Last update timestamp |

### 5. `transactions`

Stores payment transactions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Unique transaction identifier |
| `order_id` | UUID | FOREIGN KEY (orders.id), NOT NULL | Reference to order |
| `payment_method` | VARCHAR(50) | NOT NULL | Payment method: 'uzcard', 'humo' |
| `amount_uzs` | DECIMAL(10, 2) | NOT NULL | Transaction amount in UZS |
| `status` | VARCHAR(50) | DEFAULT 'pending', NOT NULL | Transaction status: 'pending', 'completed', 'failed', 'refunded' |
| `payment_id` | VARCHAR(255) | NULLABLE | External payment gateway transaction ID |
| `metadata` | JSONB | NULLABLE | Additional transaction metadata |
| `created_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Transaction creation timestamp |
| `updated_at` | TIMESTAMP | DEFAULT NOW(), NOT NULL | Last update timestamp |

## Indexes

- `users.telegram_id` - UNIQUE index
- `orders.user_id` - Index for user order queries
- `orders.service_id` - Index for service order queries
- `orders.status` - Index for status filtering
- `transactions.order_id` - Index for order transaction queries
- `transactions.status` - Index for status filtering

## Relationships

- `users` 1:N `orders`
- `services` 1:N `orders`
- `orders` 1:1 `order_credentials` (optional, for manual services)
- `orders` 1:N `transactions`
