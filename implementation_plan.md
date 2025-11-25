# LSEG OKR Platform - Implementation Plan

## Goal Description
Build a hierarchical OKR management platform for LSEG Digital Assets team. The platform supports Programme, Sub-project, and Squad levels with "trickle-down" OKRs. It features a tabular tracking view, historical progress generation, and an Admin console.
Tech stack: Next.js 15, TypeScript, Inversify (DI), Azure SQL (or In-memory mock), NextAuth, Vanilla CSS, Docker.

## User Review Required
> [!IMPORTANT]
> **Database Selection**: Recommending **Azure SQL Database** as the most economical and standard relational option on Azure.
> **Authentication**: Passwords will be passed as environment variables for initial seeding/verification as requested.
> **Styling**: Strictly using Vanilla CSS / CSS Modules (No Tailwind).

## Proposed Changes

### Project Structure
- `src/app`: Next.js App Router pages and API routes.
- `src/components`: React components (Vanilla CSS).
- `src/core`: Domain logic, Entities, Repository Interfaces.
- `src/infrastructure`: Implementations (Azure SQL Repos, In-Memory Repos, DI Container).
- `src/di`: Inversify container setup.

### Architecture & DI
- Use **InversifyJS** to manage dependencies.
- Define `IOKRRepository`, `IUserRepository`, `IHierarchyRepository`.
- Implement `InMemoryOKRRepository` (using `Map` or simple arrays) for local dev.
- Implement `AzureSqlOKRRepository` (using Prisma or raw SQL) for production.
- Switch implementations based on `process.env.USE_MOCK_DB`.

### Database Schema (Conceptual)
- **User**: id, email, password_hash, role, name.
- **HierarchyNode**: id, name, type (PROGRAMME, SUBPROJECT, SQUAD), parent_id.
- **Objective**: id, title, description, node_id, parent_objective_id (for linking).
- **KeyResult**: id, title, target_value, current_value, objective_id, owner_id.

### Authentication
- **NextAuth.js** with `CredentialsProvider`.
- Verify credentials against the `IUserRepository`.
- Support "View Only" and "Admin" roles via session claims.

## Verification Plan

### Automated Tests
- **Unit Tests**: Jest tests for Domain logic and Repositories.
- **Integration Tests**: Test API endpoints with In-Memory DB.

### Manual Verification
- Run `npm run dev` with `USE_MOCK_DB=true` to verify full functionality without Azure.
- Verify Admin Console allows creating users/roles.
- Verify OKR hierarchy creation and linking.
