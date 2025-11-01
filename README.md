# BotPe Clean - Laundry Management SaaS Platform

A comprehensive, multi-tenant SaaS platform for laundry business management built with Next.js 15, TypeScript, and Prisma.

## Features

- **Multi-Tenant Architecture** - Secure row-level data isolation
- **POS System** - Fast order processing on any device
- **Delivery Management** - Pickup/delivery scheduling with driver tracking
- **Staff Management** - Role-based access control (RBAC)
- **Customer Portal** - Self-service booking and tracking
- **Multi-Store Support** - Manage multiple locations from one dashboard
- **Subscriptions** - Tiered pricing with usage-based billing
- **White-Label Branding** - Custom domains and branding

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5+
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** Better Auth
- **UI Components:** ShadCN/UI (Radix UI)
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand
- **Forms:** React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 16+
- npm or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ramborau/BotPe-Clean-Claude.git
cd botpe-clean-app
```

2. Install dependencies:
```bash
npm install
```

3. **Set up PostgreSQL database:**

   **Option A - Local PostgreSQL (Recommended):**
   ```bash
   # macOS
   brew install postgresql@16
   brew services start postgresql@16
   createdb botpe_clean

   # Linux
   sudo apt install postgresql
   sudo -u postgres createdb botpe_clean
   ```

   **Option B - Cloud Database (Easier):**
   - Sign up at https://neon.tech (free tier)
   - Create new project
   - Copy connection string

4. Set up environment variables:
```bash
cp .env.example .env
# Edit .env and update DATABASE_URL with your connection string
```

5. Initialize the database:
```bash
npm run db:generate      # Generate Prisma Client
npm run db:migrate       # Create database tables
npm run db:seed          # Load demo data
```

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) and login:
```
Email: owner@demolaundry.com
Password: password123
```

📚 **Detailed database setup:** See [DATABASE-SETUP.md](./DATABASE-SETUP.md)

## Project Structure

```
botpe-clean-app/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Protected dashboard routes
│   ├── (public)/          # Public routes
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/                # ShadCN UI components
│   ├── forms/             # Form components
│   ├── layouts/           # Layout components
│   └── features/          # Feature-specific components
├── lib/                   # Utilities and helpers
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript types
├── stores/                # Zustand stores
├── server/                # Server-only code
│   ├── actions/           # Server actions
│   ├── services/          # Business logic
│   └── middleware/        # Middleware functions
├── prisma/                # Database schema
└── public/                # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npx prisma studio` - Open Prisma Studio

## Project Status

View the real-time development status at: [/status.html](/status.html)

## Documentation

- [PRD](../BotPe%20Clean/PRD.MD) - Product Requirements Document
- [Tech Stack](../BotPe%20Clean/TECHSTACK.MD) - Detailed technology choices
- [Database Schema](../BotPe%20Clean/DATABASE-SCHEMA.MD) - Database design
- [API Specification](../BotPe%20Clean/API-SPECIFICATION.MD) - API endpoints
- [Design System](../BotPe%20Clean/DESIGN-SYSTEM.MD) - UI/UX guidelines

## License

Proprietary - All rights reserved

## Support

For support, email support@botpeclean.com
