# Database Setup Guide

## Prerequisites

You need PostgreSQL installed on your system. Choose one of the following options:

### Option 1: Install PostgreSQL Locally (Recommended for Development)

#### macOS
```bash
# Using Homebrew
brew install postgresql@16
brew services start postgresql@16

# Create database
createdb botpe_clean
```

#### Linux (Ubuntu/Debian)
```bash
# Install PostgreSQL
sudo apt update
sudo apt install postgresql postgresql-contrib

# Start service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Create database
sudo -u postgres createdb botpe_clean
```

#### Windows
1. Download PostgreSQL from https://www.postgresql.org/download/windows/
2. Install with default settings
3. Remember the password you set for 'postgres' user
4. Use pgAdmin or command line to create database `botpe_clean`

### Option 2: Use Cloud PostgreSQL (Easier Setup)

#### Neon (Free Tier Available)
1. Go to https://neon.tech
2. Sign up for free account
3. Create new project
4. Copy the connection string
5. Update `.env` file with connection string

#### Supabase (Free Tier Available)
1. Go to https://supabase.com
2. Create new project
3. Get database connection string from Settings > Database
4. Update `.env` file

#### Railway (Free Tier Available)
1. Go to https://railway.app
2. Create new project
3. Add PostgreSQL database
4. Copy connection string
5. Update `.env` file

---

## Setup Steps

### 1. Update Environment Variables

Edit `.env` file and update the `DATABASE_URL`:

**For Local PostgreSQL:**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/botpe_clean?schema=public"
```

**For Cloud PostgreSQL (Neon/Supabase/Railway):**
```env
DATABASE_URL="postgresql://user:password@host:port/database?sslmode=require"
```

### 2. Generate Prisma Client

```bash
npm run db:generate
```

### 3. Run Database Migrations

This will create all the tables in your database:

```bash
npm run db:migrate
```

You'll be prompted to name the migration. You can use: `initial_setup`

### 4. Seed Demo Data (Optional but Recommended)

This will create demo tenant, users, and sample data:

```bash
npm run db:seed
```

### 5. Verify Setup

Open Prisma Studio to view your database:

```bash
npm run db:studio
```

This will open http://localhost:5555 where you can browse your data.

---

## Troubleshooting

### Error: "Can't reach database server"

**Solution:**
- Verify PostgreSQL is running: `pg_isready`
- Check connection string in `.env`
- For local setup, ensure port 5432 is not in use
- For cloud setup, check if your IP is whitelisted

### Error: "Database does not exist"

**Solution:**
```bash
# Create the database
createdb botpe_clean

# Or using psql
psql -U postgres
CREATE DATABASE botpe_clean;
\q
```

### Error: "Password authentication failed"

**Solution:**
- Check username and password in `DATABASE_URL`
- For local setup, default user is usually `postgres` with no password or `postgres`
- Reset PostgreSQL password if needed

### Error: "SSL connection required"

**Solution:**
Update your `DATABASE_URL` to include SSL mode:
```env
DATABASE_URL="postgresql://user:pass@host:port/db?sslmode=require"
```

### Port Already in Use

If port 5432 is in use:
```bash
# Find process using port
lsof -i :5432

# Kill the process (replace PID)
kill -9 PID
```

---

## Quick Start with Docker (Alternative)

If you have Docker installed:

```bash
# Create docker-compose.yml
cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  postgres:
    image: postgres:16
    environment:
      POSTGRES_DB: botpe_clean
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
EOF

# Start PostgreSQL
docker-compose up -d

# Verify it's running
docker-compose ps
```

Then follow steps 2-5 above.

---

## After Setup

Once database is set up, start the development server:

```bash
npm run dev
```

Visit http://localhost:3000 and login with demo credentials:

```
Email: owner@demolaundry.com
Password: password123
```

---

## Database Management Commands

```bash
# Generate Prisma Client (after schema changes)
npm run db:generate

# Create a new migration
npm run db:migrate

# Push schema to database (dev only, no migration files)
npm run db:push

# Seed demo data
npm run db:seed

# Open Prisma Studio (database GUI)
npm run db:studio

# Reset database (WARNING: Deletes all data!)
npx prisma migrate reset
```

---

## Production Deployment

For production, consider:

1. **Managed PostgreSQL**:
   - AWS RDS
   - Google Cloud SQL
   - Azure Database for PostgreSQL
   - DigitalOcean Managed Databases

2. **Connection Pooling**:
   - Use PgBouncer
   - Or serverless-friendly pooling (Neon, Supabase)

3. **Backups**:
   - Set up automated daily backups
   - Test restore procedures

4. **Monitoring**:
   - Enable slow query logging
   - Monitor connection pool usage
   - Track database size growth

---

## Need Help?

- Prisma Docs: https://www.prisma.io/docs
- PostgreSQL Docs: https://www.postgresql.org/docs/
- Project Issues: https://github.com/ramborau/BotPe-Clean-Claude/issues
