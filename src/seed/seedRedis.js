import redis from "../config/redis.js";

const inventories = [
  { dealId: "deal-001", count: 100 },
  { dealId: "deal-002", count: 5 },
  { dealId: "deal-003", count: 50 },
  { dealId: "deal-004", count: 10 },
];

async function seedRedis() {
  for (const item of inventories) {
    await redis.set(`deal:${item.dealId}:inventory`, item.count);
  }

  console.log("✅ Redis inventory initialized");
  process.exit(0);
}

seedRedis().catch((err) => {
  console.error("❌ Redis seed failed", err);
  process.exit(1);
});
