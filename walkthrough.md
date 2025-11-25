# LSEG OKR Platform - Walkthrough

## Overview
This is a hierarchical OKR management platform built with Next.js 15, TypeScript, and Azure SQL (with In-Memory mock support).

## Features
- **Hierarchy Management**: Programme -> Subproject -> Squad.
- **OKR Management**: Create Objectives and Key Results, link them (trickle down).
- **Dashboard**: View hierarchy and drill down to details.
- **Admin Console**: Manage users (view-only for now).
- **Authentication**: Role-Based Access Control (RBAC) using NextAuth.js.

## Prerequisites
- Node.js 18+
- Docker (optional, for containerization)

## Getting Started

### 1. Installation
```bash
npm install
```

### 2. Environment Setup
The project uses a `.env` file for configuration. A sample is provided below:
```env
DATABASE_URL="sqlserver://localhost:1433;database=mydb;user=sa;password=yourStrong(!)Password;encrypt=true;trustServerCertificate=true"
USE_MOCK_DB=true
AUTH_SECRET="supersecretkey"
ADMIN_EMAIL="admin@lseg.com"
ADMIN_PASSWORD="adminpassword"
```

### 3. Running Locally (Mock DB)
To run the application with the In-Memory repository (no database required):
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### 4. Running with Azure SQL
1. Update `.env` to set `USE_MOCK_DB=false` and provide a valid `DATABASE_URL`.
2. Run Prisma migrations:
   ```bash
   npx prisma migrate dev
   ```
3. Start the app:
   ```bash
   npm run dev
   ```

### 5. Docker
Build and run the container:
```bash
docker-compose up --build
```

## Testing
Run the verification script for Dependency Injection:
```bash
npx tsx test-di.ts
```

## Architecture
- **Frontend**: Next.js App Router, Vanilla CSS (Global Styles).
- **Backend**: Server Actions, InversifyJS for DI.
- **Database**: Prisma ORM (Azure SQL / In-Memory).
- **Auth**: NextAuth.js v5 (Beta).

## Key Files
- `src/di/container.ts`: Dependency Injection setup.
- `src/core/entities`: Domain models.
- `src/infrastructure/repositories`: Data access implementations.
- `src/app/actions`: Server Actions for business logic.
