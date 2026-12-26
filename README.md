# Docker Quick Cheat Sheet (Backend + MongoDB)

---

### 1. Dockerfile & Image Build
- Base: `node:22-alpine` (lightweight Linux — `sh`, `wget` thake; `bash`/`curl` default thake na)
- `.dockerignore` e `.env`, `node_modules`, `.git` rakhen (secret image e jabe na)
- `ENV PORT=5000` + `EXPOSE ${PORT}` (default port)

```bash
docker build -t backend:1.1 .
docker images
```

---

### 2. Container Run (Normal & With `.env`)
```bash
# Normal run
docker run -d -p 4020:5000 --name backend backend:1.1

# With .env file (recommended for VPS)
docker run -d --env-file .env -p 4020:5014 --name backend backend:1.1
```
> Host port:Container port (`-p 4020:5014`). `.env` er `PORT` ar container port **ek** hote hobe.

---

### 3. Check Logs & Test API
```powershell
docker ps                                  # Running containers
docker logs backend                        # Server & DB logs
curl.exe http://localhost:4020/users       # PowerShell e API test
```

---

### 4. Container er Bhitore Dhoka (`exec`) & `curl`
```bash
docker exec -it backend sh                 # Alpine shell e dhoka (ber hote: exit)
netstat -tlnp                              # Listening port dekha
wget -qO- http://localhost:5014/users      # Built-in check
```

**Alpine e `curl` install & docs:**
```sh
apk add --no-cache curl
curl http://localhost:5014/users
```
- Docs: https://wiki.alpinelinux.org/wiki/Alpine_Package_Keeper
- Package Search: https://pkgs.alpinelinux.org/packages

*(Note: Container er bhitore `docker ps` cholbe na — `docker` host e chalaben.)*

---

### 5. Official Image (Docker Hub Explore)
- Explore: https://hub.docker.com/search?type=image&image_filter=official
- Example MongoDB: `mongo:8.3.18-noble` (default port `27017`)

---

### 6. Docker Compose (Backend + MongoDB + Network)
```yaml
services:
  backend:
    container_name: backend_node
    image: shamimrana2006/testbackend:1.1
    ports:
      - "5001:5014"
    env_file:
      - .env
    networks:
      - dbNetwork

  db:
    container_name: mongoDb
    image: mongo:8.3.18-noble
    ports:
      - "27017:27017"
    networks:
      - dbNetwork

networks:
  dbNetwork:
    driver: bridge
```
> **MongoDB URI Rule (Bridge Network):**
> - Container → DB: `mongodb://db:27017/backend` *(service name)*
> - Windows/Local → DB: `mongodb://localhost:27017/backend`

**Compose Commands:**
```bash
docker compose up -d                                # Start
docker compose -f /path/to/docker-compose.yml up -d # Custom path
docker compose pull                                 # Latest image pull
docker compose up -d --force-recreate               # Fresh restart
docker compose logs -f backend                      # Live logs
docker compose stop                                 # Stop only
docker compose down                                 # Stop & remove containers/network
```

---

### 7. Container & Image Stop / Remove / Prune
```powershell
# Single container
docker stop backend
docker rm backend
docker rm -f backend                       # Force stop + remove

# All containers
docker stop (docker ps -aq)                # Sob stop
docker container prune -f                  # Sob stopped container delete

# Images
docker rmi backend:1.1                     # Specific image delete
docker image prune -f                      # Unused images delete
```

---

### 8. Docker Hub Push & VPS Pull
```bash
docker login
docker tag backend:1.1 shamimrana2006/testbackend:1.2
docker push shamimrana2006/testbackend:1.2

# VPS e:
docker pull shamimrana2006/testbackend:1.2
```
