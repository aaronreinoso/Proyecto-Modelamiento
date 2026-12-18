# Kitty Seguros — Backend API

Modular REST API for an insurance management platform covering policy administration, coverages, benefits, client contracts, claims/reimbursements, payments, document storage, and operational reporting.

**Frontend Repository:** [aaronreinoso/Proyecto-Modelamiento-FrontEnd](https://github.com/aaronreinoso/Proyecto-Modelamiento-FrontEnd)  
**Live Frontend:** [proyecto-modelamiento-front-end.vercel.app](https://proyecto-modelamiento-front-end.vercel.app)

## Architecture & Domain Modules

Built with **NestJS 11**, **TypeORM**, and **PostgreSQL**, organized into self-contained feature modules with DTO validation (`class-validator` / `class-transformer`):

```text
src/
├── usuarios/             # User management & authentication
├── roles/                # Role-based access control
├── clientes/             # Client registry and profiles
├── seguro/               # Insurance policy catalog
├── tipo-seguro/          # Insurance categories/types
├── cobertura/            # Policy coverage rules
├── beneficios/           # Policy benefits
├── cliente-seguros/      # Client policy subscriptions & contracts
├── archivos-seguro/      # Policy documentation metadata
├── reembolzos/           # Claims & reimbursement workflow
├── archivo-reembolzos/   # Supporting evidence for claims
├── pago/                 # Payment tracking & history
├── reportes/             # Aggregated reporting endpoints
└── cloudinary/           # Cloud media & PDF upload integration
```

## Tech Stack

- **Framework:** NestJS 11, Express
- **Language:** TypeScript 5.7
- **ORM & Database:** TypeORM 0.3, PostgreSQL 14 (Docker Compose)
- **File Storage:** Cloudinary SDK v2
- **Validation:** `class-validator`, `class-transformer`
- **Testing & Tooling:** Jest, Supertest, ESLint, Prettier

## Getting Started

### Prerequisites

- Node.js 20+
- Docker & Docker Compose (for local PostgreSQL)

### Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=kitty_seguros
DB_USERNAME=postgres
DB_PASSWORD=your_secure_password

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Run Locally

```bash
# Start PostgreSQL container
docker compose up -d

# Install dependencies
npm install

# Run in watch mode
npm run start:dev
```

### Scripts

```bash
npm run build        # Compile TypeScript bundle
npm run start:prod   # Start compiled production server
npm run lint         # Run ESLint
npm test             # Run unit tests
npm run test:e2e     # Run end-to-end tests
```
