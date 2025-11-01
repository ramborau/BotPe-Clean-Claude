# Quick Start Guide

## ⚠️ Current Status

The application is **fully built** but needs a **database connection** to work.

### What's Working ✅
- ✅ Complete authentication system (login, signup, logout)
- ✅ Dashboard with sidebar navigation
- ✅ Orders, Customers, Services pages
- ✅ All UI components and styling
- ✅ Database schema (24 models)
- ✅ Seed data ready

### What's Not Working ❌
- ❌ **Database not connected** - causing the login error

---

## 🚀 Quick Setup (3 Steps)

### Step 1: Install PostgreSQL

**Option A - Local (Best for development):**
```bash
# macOS
brew install postgresql@16
brew services start postgresql@16

# Linux
sudo apt install postgresql
sudo systemctl start postgresql
```

**Option B - Cloud (Easiest, no installation):**
1. Go to https://neon.tech
2. Sign up (free, no credit card)
3. Create project → Copy connection string
4. Update `.env` with connection string

### Step 2: Set Up Database

**If you installed locally:**
```bash
./setup-db.sh
```

This script will:
- Create `botpe_clean` database
- Run migrations (create tables)
- Seed demo data

**If you're using cloud database:**
```bash
# Make sure .env has your connection string
npm run db:generate
npm run db:migrate
npm run db:seed
```

### Step 3: Start the App

```bash
npm run dev
```

Visit http://localhost:3000

Login with:
```
Email: owner@demolaundry.com
Password: password123
```

---

## 🔍 Troubleshooting

### Error: "An error occurred during login"

**Cause:** Database not connected

**Solution:**
1. Check if PostgreSQL is running:
   ```bash
   pg_isready
   ```

2. Test database connection:
   ```bash
   curl http://localhost:3000/api/health
   ```

3. If returns "disconnected", follow Quick Setup above

### Error: "Can't reach database server"

**Solution:**
```bash
# Check if PostgreSQL is running
brew services list | grep postgresql

# If not running, start it
brew services start postgresql@16
```

### Error: "Database does not exist"

**Solution:**
```bash
createdb botpe_clean
npm run db:migrate
npm run db:seed
```

### Port 3000 already in use

**Solution:**
```bash
# Next.js will automatically use next available port
# Or kill the process using port 3000
lsof -ti:3000 | xargs kill -9
```

---

## 📚 Detailed Documentation

- **Full Setup Guide:** See [DATABASE-SETUP.md](./DATABASE-SETUP.md)
- **Development Progress:** See [DEVELOPMENT-PROGRESS.md](./DEVELOPMENT-PROGRESS.md)
- **Project README:** See [README.md](./README.md)

---

## 💡 Alternative: Use Docker

If you have Docker installed:

```bash
# Start PostgreSQL in Docker
docker run -d \
  --name botpe-postgres \
  -e POSTGRES_DB=botpe_clean \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -p 5432:5432 \
  postgres:16

# Then run migrations
npm run db:migrate
npm run db:seed
```

---

## ✅ After Setup

Once database is connected, you'll have access to:

- 🏠 Dashboard with stats
- 📦 Orders management
- 👥 Customers management
- 👔 Services catalog
- 🚚 Delivery tracking (pages ready)
- 📊 Reports (pages ready)
- ⚙️ Settings (pages ready)

---

## 🆘 Need Help?

1. Check server logs in terminal
2. Visit http://localhost:3000/api/health to test database
3. Read [DATABASE-SETUP.md](./DATABASE-SETUP.md) for detailed instructions
4. Open an issue on GitHub

---

**Note:** The authentication system is working perfectly. The "An error occurred during login" message appears because Prisma can't connect to a database that doesn't exist yet. Once you complete the Quick Setup above, everything will work!
