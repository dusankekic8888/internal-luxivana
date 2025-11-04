#!/bin/bash

# Luxivana Admin System - Quick Setup Script

echo "🚀 Setting up Luxivana Admin System..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check for required environment variables
echo "🔍 Checking environment setup..."

# Create .env.local if it doesn't exist
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOF
# Luxivana Admin System Environment Variables

# Database
DATABASE_URL="your-database-url-here"

# Authentication
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Admin Configuration
ADMIN_DEFAULT_EMAIL="admin@luxivana.com"
ADMIN_DEFAULT_PASSWORD="admin123"

# API Keys (for production)
AUSTRAC_API_KEY="your-austrac-api-key"
ASIC_API_KEY="your-asic-api-key"
BANKING_API_KEY="your-banking-api-key"

# Email Configuration
SMTP_HOST="your-smtp-host"
SMTP_PORT="587"
SMTP_USER="your-smtp-user"
SMTP_PASS="your-smtp-password"

# Compliance Settings
KYC_VERIFICATION_ENABLED="true"
AML_MONITORING_ENABLED="true"
AUDIT_LOGGING_ENABLED="true"
EOF
    echo "✅ Created .env.local - please update with your actual values"
else
    echo "✅ .env.local already exists"
fi

# Check if admin components exist
echo "🔍 Checking admin components..."

COMPONENTS=(
    "components/admin/admin-dashboard.tsx"
    "components/admin/enhanced-milestone-management.tsx"
    "components/admin/order-freeze-management.tsx"
    "components/wallet/user-wallet.tsx"
    "components/trading/token-trading.tsx"
    "lib/admin-types.ts"
)

for component in "${COMPONENTS[@]}"; do
    if [ -f "$component" ]; then
        echo "✅ $component"
    else
        echo "❌ Missing: $component"
    fi
done

# Start the development server
echo ""
echo "🚀 Starting Luxivana Admin System..."
echo ""
echo "📋 Quick Access Guide:"
echo "   • Admin Dashboard: http://localhost:3000/admin"
echo "   • Main App: http://localhost:3000"
echo ""
echo "🔐 Default Admin Credentials:"
echo "   • Email: admin@luxivana.com"
echo "   • Password: admin123"
echo ""
echo "📚 Documentation:"
echo "   • Usage Guide: docs/HOW_TO_USE_ADMIN_SYSTEM.md"
echo "   • Technical Docs: docs/ADMIN_SYSTEM_COMPLETE.md"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the Next.js development server
npm run dev