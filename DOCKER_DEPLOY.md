# Docker Deploy Guide

# Game Vui Học - Docker Deployment

## Prerequisites
- Docker Desktop installed
- Docker Compose installed

## Quick Start

### 1. Build and run with Docker Compose
```bash
docker-compose up -d --build
```

### 2. Configure local domain (macOS)
Add the following line to your `/etc/hosts` file:
```bash
sudo nano /etc/hosts
```

Add this line:
```
127.0.0.1 gamevuihoc.dev
```

Save and exit (Ctrl+O, Enter, Ctrl+X)

### 3. Access the application
Open your browser and go to:
- http://gamevuihoc.dev

## Docker Commands

### Build the image
```bash
docker build -t gamevuihoc .
```

### Run the container
```bash
docker run -d -p 80:80 --name gamevuihoc gamevuihoc
```

### Stop the container
```bash
docker stop gamevuihoc
# or
docker-compose down
```

### View logs
```bash
docker logs gamevuihoc
# or
docker-compose logs -f
```

### Restart the container
```bash
docker restart gamevuihoc
# or
docker-compose restart
```

### Remove the container
```bash
docker rm gamevuihoc
# or
docker-compose down -v
```

### Rebuild after code changes
```bash
docker-compose up -d --build
```

## Troubleshooting

### Port 80 already in use
If port 80 is already in use, you can change it in `docker-compose.yml`:
```yaml
ports:
  - "8080:80"  # Change 80 to 8080 or any other port
```

Then access via: http://gamevuihoc.dev:8080

### Permission denied on macOS
If you get permission errors when editing /etc/hosts:
```bash
sudo chmod 644 /etc/hosts
```

### Clear browser cache
If you see old content, clear your browser cache or open in incognito mode.

## Production Deployment

For production deployment on a server with a real domain:

1. Replace `gamevuihoc.dev` in `nginx.conf` with your actual domain
2. Set up SSL certificates (Let's Encrypt recommended)
3. Update docker-compose.yml to include SSL ports (443)
4. Use environment variables for configuration

## Performance

The Docker image uses:
- Multi-stage build for smaller image size
- Nginx for fast static file serving
- Gzip compression enabled
- Static asset caching (1 year)
- React Router support with proper fallback

## Support

For issues, check:
- Docker Desktop is running
- No other service is using port 80
- /etc/hosts file is configured correctly
- Browser cache is cleared
