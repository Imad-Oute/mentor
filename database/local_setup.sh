#!/bin/bash
# ============================================================================
# Local PostgreSQL Setup Script
# Description: Sets up local PostgreSQL database for mentor application
# Author: Database Architecture Team
# Date: 2025-12-05
# ============================================================================

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
DB_NAME="mentor_db"
DB_USER="mentor_user"
DB_PASSWORD="mentor_password_change_me"
DB_HOST="localhost"
DB_PORT="5432"

echo -e "${GREEN}============================================================================${NC}"
echo -e "${GREEN}Local PostgreSQL Setup for Mentor Application${NC}"
echo -e "${GREEN}============================================================================${NC}"
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo -e "${RED}Error: PostgreSQL is not installed${NC}"
    echo "Please install PostgreSQL first:"
    echo "  Ubuntu/Debian: sudo apt-get install postgresql postgresql-contrib"
    echo "  Fedora/RHEL: sudo dnf install postgresql-server postgresql-contrib"
    echo "  macOS: brew install postgresql"
    exit 1
fi

echo -e "${GREEN}✓ PostgreSQL is installed${NC}"

# Check if PostgreSQL service is running
if ! pg_isready -h $DB_HOST -p $DB_PORT &> /dev/null; then
    echo -e "${YELLOW}PostgreSQL service is not running. Starting it...${NC}"
    
    # Try to start PostgreSQL (method varies by OS)
    if command -v systemctl &> /dev/null; then
        sudo systemctl start postgresql
    elif command -v brew &> /dev/null; then
        brew services start postgresql
    else
        echo -e "${RED}Could not start PostgreSQL automatically${NC}"
        echo "Please start PostgreSQL manually and run this script again"
        exit 1
    fi
    
    sleep 2
    
    if ! pg_isready -h $DB_HOST -p $DB_PORT &> /dev/null; then
        echo -e "${RED}Failed to start PostgreSQL${NC}"
        exit 1
    fi
fi

echo -e "${GREEN}✓ PostgreSQL service is running${NC}"

# Create database user (if not exists)
echo ""
echo -e "${YELLOW}Creating database user: $DB_USER${NC}"
sudo -u postgres psql -c "CREATE USER $DB_USER WITH PASSWORD '$DB_PASSWORD';" 2>/dev/null || echo "User already exists"

# Create database (if not exists)
echo -e "${YELLOW}Creating database: $DB_NAME${NC}"
sudo -u postgres psql -c "CREATE DATABASE $DB_NAME OWNER $DB_USER;" 2>/dev/null || echo "Database already exists"

# Grant privileges
echo -e "${YELLOW}Granting privileges${NC}"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;"

echo -e "${GREEN}✓ Database and user created${NC}"

# Run migrations
echo ""
echo -e "${YELLOW}Running database migrations...${NC}"

MIGRATIONS_DIR="database/migrations"

if [ ! -d "$MIGRATIONS_DIR" ]; then
    echo -e "${RED}Error: Migrations directory not found: $MIGRATIONS_DIR${NC}"
    exit 1
fi

# Set PGPASSWORD for non-interactive execution
export PGPASSWORD=$DB_PASSWORD

# Run each migration in order
for migration in $MIGRATIONS_DIR/*.sql; do
    if [ -f "$migration" ]; then
        filename=$(basename "$migration")
        
        # Skip reset and seed data by default
        if [[ "$filename" == "00_reset.sql" ]]; then
            echo -e "${YELLOW}⊘ Skipping $filename (reset script)${NC}"
            continue
        fi
        
        if [[ "$filename" == "07_seed_data.sql" ]]; then
            echo -e "${YELLOW}⊘ Skipping $filename (seed data - run manually if needed)${NC}"
            continue
        fi
        
        echo -e "${YELLOW}→ Running $filename${NC}"
        psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f "$migration"
        
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}  ✓ $filename completed${NC}"
        else
            echo -e "${RED}  ✗ $filename failed${NC}"
            exit 1
        fi
    fi
done

unset PGPASSWORD

echo ""
echo -e "${GREEN}============================================================================${NC}"
echo -e "${GREEN}✓ Database setup complete!${NC}"
echo -e "${GREEN}============================================================================${NC}"
echo ""
echo "Database connection details:"
echo "  Host: $DB_HOST"
echo "  Port: $DB_PORT"
echo "  Database: $DB_NAME"
echo "  User: $DB_USER"
echo "  Password: $DB_PASSWORD"
echo ""
echo "Connection string:"
echo "  postgresql://$DB_USER:$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Update your .env file with the connection string"
echo "2. Test the connection: psql postgresql://$DB_USER:$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME"
echo "3. Run your application"
echo ""
echo -e "${YELLOW}To connect to Supabase instead:${NC}"
echo "1. Go to your Supabase project settings"
echo "2. Copy the connection string from Database → Connection string"
echo "3. Update your .env file with Supabase credentials"
echo ""
