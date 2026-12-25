# Demo deploy runbook (VPS)

Goal: public URL for pilots and AI Lounge — **you** run this once on any Docker host.

This is the minimal path that matches `docker-compose.yml` in the repo.

---

## 0. Prerequisites

- VPS with **Docker + Docker Compose v2** (2 vCPU / 4 GB RAM recommended)
- Open ports **80/443** (or only **3000** for IP-only demo)
- At least one LLM key (`GEMINI_API_KEY` or `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`)

---

## 1. Install Docker (Ubuntu example)

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl
# follow official Docker install for your distro, then:
sudo usermod -aG docker $USER
# re-login
docker version
docker compose version
```

---

## 2. Clone and secrets

```bash
git clone https://github.com/ppiiyo/AgentForge44.git
cd AgentForge44
cp .env.example .env
```

Edit `.env` (required):

```bash
JWT_SECRET=$(openssl rand -base64 48)
ENCRYPTION_MASTER_KEY=$(openssl rand -base64 48)
POSTGRES_PASSWORD=$(openssl rand -base64 24)
# put those three values into .env without command substitution noise

GEMINI_API_KEY=...   # or OPENAI_API_KEY / ANTHROPIC_API_KEY
```

Optional for demos that tolerate empty KB:

```bash
# if supported by your image build args / backend env
DEMO_MODE=true
```

(`RAGNodeStrategy` falls back to simulated chunks when `DEMO_MODE=true` and retrieval fails.)

---

## 3. Launch stack

```bash
docker compose up -d --build
docker compose ps
curl -fsS http://127.0.0.1:3000/readyz || curl -fsS http://127.0.0.1:3000/api/v1/health
```

UI: **http://YOUR_IP:3000**

First registered user = admin.

Seed templates (if not auto-run in image):

```bash
docker compose exec kostromai44-backend npm run db:seed
# or depending on image entrypoint — if seed is not in image, run against local sqlite path instead
```

If seed is only available in dev image, import templates from Marketplace after login or run seed from a one-off node container with the same `DATABASE_URL`.

---

## 4. TLS (recommended)

Put **Caddy** or **nginx** on the host in front of port 3000, or add a `caddy` service later.

Example Caddyfile:

```
demo.example.com {
  reverse_proxy 127.0.0.1:3000
}
```

---

## 5. After URL is live

1. Paste URL into `README.md` / `README.ru.md` demo status line (replace “being restored”).
2. Run one Support Agent template end-to-end; screenshot for AI Lounge.
3. Post from `docs/AI_LOUNGE_POST.md`.
4. Share `docs/PILOT_OFFER.md` with design partners.

---

## 6. Hardening checklist for public demo

- [ ] Strong secrets in `.env` (not defaults)
- [ ] Rate limits enabled (already in app for many routes)
- [ ] No production customer data on demo host
- [ ] Restart policy `unless-stopped` (compose already)
- [ ] Nightly `docker compose pull` only if you pin images later
- [ ] Firewall: only 80/443 (and SSH) public

---

## Rollback

```bash
docker compose down
# wipe volumes only if you accept data loss:
# docker compose down -v
```

---

## What Grok cannot do for you

- Create the VPS account or pay the bill
- Store your LLM API keys in the chat
- Point your DNS without access to the registrar
