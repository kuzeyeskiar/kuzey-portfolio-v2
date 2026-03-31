---
description: DevOps & CI/CD Pipeline - GitHub Actions, Docker, deployment ve otomasyon
---

# DevOps & CI/CD Pipeline

Production deployment ve sürekli entegrasyon/dağıtım pipeline'ı oluşturma workflow'u.

## Adımlar

### 1. Git Workflow
- **Branch stratejisi**: main → develop → feature/fix branches
- **Commit convention**: Conventional Commits
  ```
  feat: add user authentication
  fix: resolve login redirect issue
  docs: update API documentation
  style: format code with prettier
  refactor: simplify cart logic
  test: add unit tests for auth
  chore: update dependencies
  ```
- PR template ve review checklist

### 2. Dockerization
```dockerfile
# Multi-stage build
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./

FROM base AS deps
RUN npm ci --only=production

FROM base AS build
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/package.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/mydb
    depends_on:
      - db
      - redis
  db:
    image: postgres:16-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: mydb
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
volumes:
  postgres_data:
```

### 3. GitHub Actions CI/CD
```yaml
name: CI/CD Pipeline
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check

  test:
    needs: lint
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_DB: test
          POSTGRES_USER: test
          POSTGRES_PASSWORD: test
        ports: ['5432:5432']
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm test -- --coverage
      - uses: codecov/codecov-action@v3

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run build

  deploy:
    needs: build
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

### 4. Environment Management
```bash
# .env.example (commit edilir)
DATABASE_URL=postgresql://user:pass@localhost:5432/mydb
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=sk_test_xxx
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# .env.local (gitignore'da)
# Gerçek değerler burada
```

### 5. Deployment Platforms
- **Vercel**: Next.js frontend (önerilen)
- **Railway/Render**: Backend API + DB
- **AWS/GCP/Azure**: Enterprise seviye
- **Cloudflare Pages**: Static sites
- **DigitalOcean App Platform**: Full-stack

### 6. Monitoring & Logging
- **Error tracking**: Sentry
- **Uptime monitoring**: UptimeRobot, Pingdom
- **Log management**: LogRocket, Datadog
- **APM**: New Relic, Datadog
- **Analytics**: Google Analytics, Plausible

### 7. Security Checklist
- [ ] Secrets GitHub Secrets'da
- [ ] .env dosyaları gitignore'da
- [ ] Dependency audit (`npm audit`)
- [ ] HTTPS zorunlu
- [ ] Rate limiting aktif
- [ ] CORS konfigürasyonu
- [ ] Security headers (Helmet)
- [ ] SQL injection koruması
- [ ] XSS koruması
