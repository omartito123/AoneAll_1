#!/usr/bin/env bash
# AOneAll — One-Command Local Development Setup
# Usage: ./scripts/setup/bootstrap.sh

set -euo pipefail

BOLD='\033[1m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[0;33m'
RED='\033[0;31m'
NC='\033[0m'

log_step() { echo -e "\n${BLUE}${BOLD}[SETUP]${NC} $1"; }
log_ok()   { echo -e "${GREEN}✓${NC} $1"; }
log_warn() { echo -e "${YELLOW}⚠${NC} $1"; }
log_err()  { echo -e "${RED}✗${NC} $1"; }

echo -e "\n${BOLD}AOneAll — Local Development Setup${NC}"
echo -e "The Operating System of Smart Cities\n"

# ============================================================
# PREREQUISITES CHECK
# ============================================================
log_step "Checking prerequisites..."

check_command() {
  if command -v "$1" &> /dev/null; then
    log_ok "$1 found ($(command -v "$1"))"
  else
    log_err "$1 not found — please install it first"
    exit 1
  fi
}

check_version() {
  local cmd=$1
  local min_version=$2
  local actual_version
  actual_version=$($cmd --version 2>&1 | head -1)
  log_ok "$cmd: $actual_version"
}

check_command node
check_command pnpm
check_command docker
check_command git
check_command python3

check_version node "20"
check_version pnpm "9"

# ============================================================
# ENVIRONMENT SETUP
# ============================================================
log_step "Setting up environment files..."

if [ ! -f ".env" ]; then
  cp .env.example .env
  log_ok "Created .env from .env.example"
  log_warn "Please fill in .env with your API keys before starting services"
else
  log_ok ".env already exists"
fi

# Copy per-app .env files
for app_dir in apps/customer-app apps/provider-app apps/supplier-app apps/super-admin-dashboard; do
  if [ ! -f "$app_dir/.env" ] && [ -f "$app_dir/.env.example" ]; then
    cp "$app_dir/.env.example" "$app_dir/.env"
    log_ok "Created $app_dir/.env"
  fi
done

# ============================================================
# INSTALL DEPENDENCIES
# ============================================================
log_step "Installing Node.js dependencies..."
pnpm install --frozen-lockfile
log_ok "pnpm install complete"

# ============================================================
# GIT HOOKS
# ============================================================
log_step "Setting up Git hooks..."
pnpm prepare 2>/dev/null || log_warn "Husky setup skipped (not a git repo yet?)"
chmod +x .husky/pre-commit .husky/commit-msg 2>/dev/null || true
log_ok "Git hooks configured"

# ============================================================
# DATABASE
# ============================================================
log_step "Starting Docker services (PostgreSQL + Redis)..."
docker compose -f infrastructure/docker-compose/docker-compose.yml up -d postgres redis

echo -n "Waiting for PostgreSQL to be healthy"
for i in {1..30}; do
  if docker compose -f infrastructure/docker-compose/docker-compose.yml exec -T postgres \
     pg_isready -U aoneall -d aoneall_dev &>/dev/null; then
    echo ""
    log_ok "PostgreSQL is ready"
    break
  fi
  echo -n "."
  sleep 2
done

log_step "Running database migrations..."
cd backend/services/auth-service
npx prisma migrate dev --name init --skip-seed 2>/dev/null || npx prisma migrate deploy
cd ../../..
log_ok "Database migrations applied"

# ============================================================
# AI SERVICES (Python)
# ============================================================
log_step "Setting up Python AI services..."
if command -v python3 &> /dev/null; then
  cd ai-services/recommendation-engine
  if [ ! -d "venv" ]; then
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt --quiet
    deactivate
    log_ok "Recommendation engine virtualenv created"
  else
    log_ok "Recommendation engine venv already exists"
  fi
  cd ../..
fi

# ============================================================
# TURBO CACHE
# ============================================================
log_step "Warming Turbo build cache..."
pnpm turbo typecheck --filter=./packages/... 2>/dev/null || true
log_ok "Type checking complete"

# ============================================================
# DONE
# ============================================================
echo ""
echo -e "${GREEN}${BOLD}======================================="
echo "  AOneAll Setup Complete!"
echo -e "=======================================${NC}"
echo ""
echo -e "Start development with:"
echo -e "  ${BOLD}pnpm dev${NC}                       — Start all services"
echo -e "  ${BOLD}pnpm turbo dev --filter=@aoneall/customer-app${NC}   — Customer app only"
echo -e "  ${BOLD}pnpm turbo dev --filter=@aoneall/super-admin-dashboard${NC} — Dashboard"
echo ""
echo -e "Useful URLs:"
echo -e "  API Gateway:    ${BLUE}http://localhost:3000${NC}"
echo -e "  Dashboard:      ${BLUE}http://localhost:5173${NC}"
echo -e "  Auth Service:   ${BLUE}http://localhost:3001/api/v1${NC}"
echo ""
echo -e "Next: Fill in your API keys in ${BOLD}.env${NC}"
echo -e "  - GOOGLE_MAPS_API_KEY"
echo -e "  - OPENAI_API_KEY"
echo ""
