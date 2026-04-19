#!/bin/bash
# =============================================================
# build-and-push.sh — Build & Push Docker Images to Docker Hub
# =============================================================
# Usage: ./build-and-push.sh <dockerhub_username>
# Example: ./build-and-push.sh said101112
# =============================================================

set -e

# Check if Docker Hub username is provided
if [ -z "$1" ]; then
    echo "❌ Error: Docker Hub username is required"
    echo "Usage: ./build-and-push.sh <dockerhub_username>"
    exit 1
fi

DOCKERHUB_USER=$1
PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEPLOY_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "============================================="
echo "🐳 Netflix Clone — Docker Hub Build & Push"
echo "============================================="
echo "Docker Hub User: $DOCKERHUB_USER"
echo "Project Root:    $PROJECT_ROOT"
echo ""

# --- Step 1: Login to Docker Hub ---
echo "🔐 Step 1: Logging in to Docker Hub..."
docker login
echo ""

# --- Step 2: Build Backend Image ---
echo "🔨 Step 2: Building Backend image..."
docker build \
    -f "$PROJECT_ROOT/backend/Dockerfile" \
    --target production \
    -t "$DOCKERHUB_USER/netflix-backend:latest" \
    "$PROJECT_ROOT/backend"
echo "✅ Backend image built: $DOCKERHUB_USER/netflix-backend:latest"
echo ""

# --- Step 3: Build Frontend Image ---
echo "🔨 Step 3: Building Frontend image (production)..."
# Copy the production nginx.conf into the frontend context temporarily
cp "$DEPLOY_DIR/vm1-frontend/nginx.conf" "$PROJECT_ROOT/frontend/nginx.prod.conf"

docker build \
    -f "$DEPLOY_DIR/vm1-frontend/Dockerfile.prod" \
    -t "$DOCKERHUB_USER/netflix-frontend:latest" \
    "$PROJECT_ROOT/frontend"

# Cleanup temporary file
rm -f "$PROJECT_ROOT/frontend/nginx.prod.conf"
echo "✅ Frontend image built: $DOCKERHUB_USER/netflix-frontend:latest"
echo ""

# --- Step 4: Push Backend Image ---
echo "🚀 Step 4: Pushing Backend image to Docker Hub..."
docker push "$DOCKERHUB_USER/netflix-backend:latest"
echo "✅ Backend image pushed!"
echo ""

# --- Step 5: Push Frontend Image ---
echo "🚀 Step 5: Pushing Frontend image to Docker Hub..."
docker push "$DOCKERHUB_USER/netflix-frontend:latest"
echo "✅ Frontend image pushed!"
echo ""

# --- Summary ---
echo "============================================="
echo "✅ All images built and pushed successfully!"
echo "============================================="
echo ""
echo "Images on Docker Hub:"
echo "  → $DOCKERHUB_USER/netflix-backend:latest"
echo "  → $DOCKERHUB_USER/netflix-frontend:latest"
echo ""
echo "Next steps:"
echo "  1. Update deployment/.env.prod with your Docker Hub username"
echo "  2. Update deployment/ansible/inventory.ini with VM IPs"
echo "  3. Run: ansible-playbook -i inventory.ini 01-install-docker.yml"
echo "  4. Run: ansible-playbook -i inventory.ini 02-deploy.yml"
echo "============================================="
