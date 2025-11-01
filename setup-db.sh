#!/bin/bash

# Database Setup Script for BotPe Clean
# This script helps set up PostgreSQL database quickly

set -e

echo "🚀 BotPe Clean - Database Setup"
echo "================================"
echo ""

# Check if PostgreSQL is installed
if command -v psql &> /dev/null; then
    echo "✅ PostgreSQL is installed"

    # Check if PostgreSQL is running
    if pg_isready &> /dev/null; then
        echo "✅ PostgreSQL is running"
    else
        echo "❌ PostgreSQL is not running"
        echo ""
        echo "Start PostgreSQL with:"
        echo "  macOS: brew services start postgresql@16"
        echo "  Linux: sudo systemctl start postgresql"
        exit 1
    fi
else
    echo "❌ PostgreSQL is not installed"
    echo ""
    echo "Install PostgreSQL:"
    echo "  macOS: brew install postgresql@16"
    echo "  Linux: sudo apt install postgresql"
    echo ""
    echo "Or use a cloud database (easier):"
    echo "  - Neon: https://neon.tech (free)"
    echo "  - Supabase: https://supabase.com (free)"
    echo "  - Railway: https://railway.app (free)"
    exit 1
fi

echo ""
echo "📦 Creating database 'botpe_clean'..."

# Try to create database
if createdb botpe_clean 2>/dev/null; then
    echo "✅ Database 'botpe_clean' created"
else
    # Database might already exist
    if psql -lqt | cut -d \| -f 1 | grep -qw botpe_clean; then
        echo "ℹ️  Database 'botpe_clean' already exists"
    else
        echo "❌ Failed to create database"
        echo ""
        echo "Try manually:"
        echo "  createdb botpe_clean"
        echo ""
        echo "Or with psql:"
        echo "  psql -U postgres"
        echo "  CREATE DATABASE botpe_clean;"
        echo "  \\q"
        exit 1
    fi
fi

echo ""
echo "🔧 Generating Prisma Client..."
npm run db:generate

echo ""
echo "📋 Running database migrations..."
npm run db:migrate

echo ""
echo "🌱 Seeding demo data..."
npm run db:seed

echo ""
echo "✅ Database setup complete!"
echo ""
echo "🎉 You can now start the app:"
echo "   npm run dev"
echo ""
echo "📝 Demo credentials:"
echo "   Email: owner@demolaundry.com"
echo "   Password: password123"
echo ""
