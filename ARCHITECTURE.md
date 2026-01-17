
---

 `architecture.md`

```md
# System Architecture – Shopcardd Flash Sale Backend

## 🎯 Goal

Design a backend system capable of handling **high-concurrency flash-sale voucher claims** while preventing:

- Overselling
- Duplicate claims
- Race conditions

---

## 🏗 High-Level Architecture

```txt
Client
  |
  | HTTP
  v
Express API
  |
  | Claim Request
  v
Redis (Lua Script)  <-- Atomic control
  |
  | Success
  v
PostgreSQL (Transaction)
