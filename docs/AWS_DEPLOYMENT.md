# AWS Deployment & CI/CD Guide (Single EC2 + GitHub Actions)

Initial production deployment runs the entire Docker Compose stack on a single AWS EC2 instance behind Nginx (`infrastructure/nginx/`), with automatic deployment triggered on every push to `main` via `.github/workflows/deploy.yml`.

---

## 1. Provision AWS EC2 Instance

1. Launch an **Ubuntu 24.04 LTS** EC2 instance (recommended: `t3.medium` or `t3.large` for building & running all containers).
2. Configure **Security Group** inbound rules:
   - `22` (SSH) — Your IP / GitHub Actions
   - `80` (HTTP) — `0.0.0.0/0`
   - `443` (HTTPS) — `0.0.0.0/0`
3. SSH into your EC2 instance and install **Docker** and **Docker Compose v2**:
   ```bash
   sudo apt-get update
   sudo apt-get install -y ca-certificates curl git
   curl -fsSL https://get.docker.com | sudo sh
   sudo usermod -aG docker $USER
   newgrp docker
   ```

---

## 2. Clone Repository & Configure `.env` on EC2

1. Clone your GitHub repository:
   ```bash
   git clone https://github.com/kavinkumar1116/stay_pilot_ai_agent.git
   cd stay_pilot_ai_agent
   ```
2. Create production `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   nano .env
   ```
3. Update these values in `.env`:
   - `NODE_ENV=production`
   - `POSTGRES_PASSWORD=<strong_password>`
   - `REDIS_PASSWORD=<strong_password>`
   - `AUTH_DATABASE_URL`, `PROPERTY_DATABASE_URL`, `RESIDENT_DATABASE_URL`, `BILLING_DATABASE_URL` (using `POSTGRES_HOST=postgres` inside Docker, e.g. `postgresql://staypilot_admin:<password>@postgres:5432/staypilot_db?schema=auth_schema`)
   - `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` (random 32+ char strings)
   - `NEXT_PUBLIC_API_URL=http://<YOUR_EC2_PUBLIC_IP>/api/v1` (or your domain `https://yourdomain.com/api/v1`)
   - `CORS_ORIGIN=http://<YOUR_EC2_PUBLIC_IP>` (or `https://yourdomain.com`)

4. Do an initial manual boot & schema push:
   ```bash
   docker compose up -d --build
   ```

---

## 3. Configure GitHub Repository Secrets (for CI/CD)

Go to your GitHub repo → **Settings → Secrets and variables → Actions → New repository secret**, and add:

| Secret Name | Value |
|---|---|
| `EC2_HOST` | Your EC2 Public IP or domain (e.g. `13.232.x.x`) |
| `EC2_USER` | `ubuntu` |
| `EC2_SSH_KEY` | Full contents of your EC2 `.pem` private key |
| `EC2_APP_DIR` | `/home/ubuntu/stay_pilot_ai_agent` |

---

## 4. Push Local Changes to GitHub (Triggers CI/CD)

From your local project folder (`d:\stay-pilot-ai-agent`):

```bash
git add .
git commit -m "feat: StayPilot AI MVP & CI/CD setup"
git push origin main
```

Once pushed:
- `.github/workflows/ci.yml` runs `pnpm install`, `typecheck`, `lint`, `build`, and `test`.
- `.github/workflows/deploy.yml` SSHs into EC2, pulls `main`, and runs `docker compose up -d --build`.

---

## 5. Future Migration Path

- Compute: Docker Compose → Amazon ECS (Fargate)
- Database: Postgres container → Amazon RDS for PostgreSQL (with `pgvector`)
- Cache/Queue: Redis container → Amazon ElastiCache
- Storage: Local uploads volume → Amazon S3
