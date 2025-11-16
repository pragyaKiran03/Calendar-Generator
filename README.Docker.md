# Docker Setup for Calendar Generator

This guide explains how to run the Calendar Generator application using Docker.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)

## Quick Start

### Production Build

To build and run both services in production mode:

```bash
docker-compose up --build
```

This will:
- Build the backend (C# ASP.NET Core) and frontend (React) images
- Start both services
- Make them available at:
  - Frontend: http://localhost:3000
  - Backend API: http://localhost:5000

### Development Mode

For development with hot-reload:

```bash
docker-compose -f docker-compose.dev.yml up --build
```

## Individual Service Commands

### Build Backend Only

```bash
cd backend
docker build -t calendar-generator-backend .
docker run -p 5000:8080 calendar-generator-backend
```

### Build Frontend Only

```bash
cd frontend
docker build -t calendar-generator-frontend .
docker run -p 3000:80 calendar-generator-frontend
```

## Docker Compose Commands

### Start Services
```bash
docker-compose up
```

### Start in Background (Detached Mode)
```bash
docker-compose up -d
```

### Stop Services
```bash
docker-compose down
```

### Rebuild and Start
```bash
docker-compose up --build
```

### View Logs
```bash
docker-compose logs -f
```

### View Specific Service Logs
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Stop and Remove Containers, Networks, and Volumes
```bash
docker-compose down -v
```

## Environment Variables

### Backend
- `ASPNETCORE_ENVIRONMENT`: Set to `Development` or `Production`
- `ASPNETCORE_URLS`: API listening URLs (default: `http://+:8080`)

### Frontend
- `VITE_API_BASE_URL`: Backend API URL (default: `http://localhost:5000/api`)

To set environment variables, edit `docker-compose.yml` or use a `.env` file.

## Network Configuration

Both services run on a shared Docker network (`calendar-network`), allowing them to communicate with each other.

## Health Checks

Both services include health checks:
- Backend: Checks `/api/calendar/2025/11` endpoint
- Frontend: Checks `/health` endpoint

## Troubleshooting

### Port Already in Use

If ports 3000, 5000, or 5001 are already in use, modify the port mappings in `docker-compose.yml`:

```yaml
ports:
  - "3001:80"  # Change 3000 to 3001
```

### CORS Issues

If you encounter CORS errors, ensure the backend CORS configuration in `Program.cs` includes your frontend URL.

### Rebuild After Code Changes

For production builds, rebuild the images after code changes:

```bash
docker-compose up --build
```

For development mode, changes are automatically reflected with volume mounts.

## Production Deployment

For production deployment:

1. Update environment variables for production
2. Use production Dockerfiles (not `.dev` versions)
3. Consider using Docker secrets for sensitive data
4. Set up reverse proxy (nginx/traefik) for HTTPS
5. Configure proper logging and monitoring

## Clean Up

To remove all containers, images, and volumes:

```bash
docker-compose down -v --rmi all
```

