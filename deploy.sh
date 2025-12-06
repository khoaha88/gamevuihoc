#!/bin/bash

echo "🎮 Game Vui Học - Docker Setup Script"
echo "======================================"
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop first."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Configure /etc/hosts
echo "📝 Configuring local domain..."
HOSTS_ENTRY="127.0.0.1 gamevuihoc.local"

if grep -q "gamevuihoc.local" /etc/hosts; then
    echo "✅ Domain already configured in /etc/hosts"
else
    echo "Adding gamevuihoc.local to /etc/hosts (requires sudo password)..."
    echo "$HOSTS_ENTRY" | sudo tee -a /etc/hosts > /dev/null
    echo "✅ Domain configured successfully"
fi

echo ""
echo "🏗️  Building and starting Docker container..."
docker compose up -d --build

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Deployment successful!"
    echo ""
    echo "🎉 Game Vui Học is now running!"
    echo "📍 Access the app at: http://gamevuihoc.local"
    echo ""
    echo "Useful commands:"
    echo "  - View logs:    docker compose logs -f"
    echo "  - Stop app:     docker compose down"
    echo "  - Restart app:  docker compose restart"
    echo ""
else
    echo ""
    echo "❌ Deployment failed. Please check the logs above."
    exit 1
fi
