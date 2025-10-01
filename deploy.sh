#!/bin/bash

# Deployment script for Task Manager application

# Check if Docker and Docker Compose are installed
if ! [ -x "$(command -v docker)" ]; then
  echo "Error: Docker is not installed. Please install Docker first." >&2
  exit 1
fi

if ! [ -x "$(command -v docker-compose)" ]; then
  echo "Error: Docker Compose is not installed. Please install Docker Compose first." >&2
  exit 1
fi

# Pull latest code from Git (if in a Git repository)
if [ -d .git ]; then
  echo "Pulling latest code from Git..."
  git pull origin main
  if [ $? -ne 0 ]; then
    echo "Warning: Git pull failed. Continuing with existing code."
  fi
fi

# Build and start containers
echo "Building and starting containers..."
docker-compose down
docker-compose build --no-cache
docker-compose up -d

# Check if containers are running
echo "Checking container status..."
if docker-compose ps | grep -q "Up"; then
  echo "Application deployed successfully!"
  echo "Frontend: http://localhost"
  echo "Backend API: http://localhost:5000/api/tasks"
else
  echo "Error: Failed to start containers." >&2
  exit 1
fi
