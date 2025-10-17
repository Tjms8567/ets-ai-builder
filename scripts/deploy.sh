#!/bin/bash

# eT'sAi Backend Deployment Script

set -e

echo "🚀 Starting eT'sAi Backend Deployment..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ .env file not found. Please create one from .env.example"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --only=production

# Build the project
echo "🔨 Building project..."
npm run build

# Run tests
echo "🧪 Running tests..."
npm test

# Check if all environment variables are set
echo "🔍 Checking environment variables..."
required_vars=(
    "SUPABASE_URL"
    "SUPABASE_ANON_KEY"
    "GITHUB_TOKEN"
    "VERCEL_TOKEN"
    "OPENAI_API_KEY"
    "STRIPE_SECRET_KEY"
    "JWT_SECRET"
)

for var in "${required_vars[@]}"; do
    if [ -z "${!var}" ]; then
        echo "❌ Environment variable $var is not set"
        exit 1
    fi
done

echo "✅ All environment variables are set"

# Create logs directory if it doesn't exist
mkdir -p logs

# Set proper permissions
chmod 755 dist/
chmod 644 logs/*.log 2>/dev/null || true

echo "✅ Deployment preparation complete!"
echo "🎉 eT'sAi Backend is ready to run!"

# Optional: Start the server
if [ "$1" = "--start" ]; then
    echo "🚀 Starting server..."
    npm start
fi