# Shopcardd Flash Sale Backend

A backend service that powers **location-based flash deals** with **high-concurrency safe voucher claiming**.  
Built with **Node.js, Express, PostgreSQL, Redis, and Docker**.

This project focuses on **correctness, atomicity, and scalability** rather than fancy features.

---

## 🚀 Features

- Discover active deals by location
- Claim flash-sale vouchers safely under high concurrency
- Prevent over-selling using Redis atomic operations
- Persist claims reliably in PostgreSQL
- Dockerized setup for easy local development

---

## 🧱 Tech Stack

| Layer | Technology |
|-----|------------|
| Runtime | Node.js (ESM) |
| Web Framework | Express.js |
| Database | PostgreSQL 15 |
| Cache / Atomic Ops | Redis 7 |
| Concurrency Control | Redis Lua Scripts |
| Containerization | Docker & Docker Compose |
| Dev Tooling | Nodemon |

---

## 📂 Project Structure

```txt
src/
├── app.js                  # Express app initialization
├── server.js               # Server bootstrap
├── config/
│   ├── db.js               # PostgreSQL connection
│   ├── redis.js            # Redis client
│   └── env.js              # Environment loader
├── routes/
│   └── deals.routes.js     # API routes
├── controllers/
│   ├── deals.controller.js # Deal discovery
│   └── claim.controller.js # Voucher claiming
├── services/
│   ├── claim.service.js    # Redis atomic logic
├── lua/
│   ├── claim.lua       # Atomic Redis Lua script
│   └── claimDeal.lua       # Atomic Redis Lua script
├── utils/
│   ├── voucher.js          # Voucher generation
│   ├── geo.js          # geo loation generation
│   └── error.js          # error dection
├── seed/
│   └── seed.sql            # Seed data
migrations/
└── 001_init.sql            # Database schema
docker-compose.yml
Dockerfile
README.md
architecture.md
