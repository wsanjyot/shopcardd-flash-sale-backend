import redis from "../config/redis.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const luaScript = fs.readFileSync(
  path.join(__dirname, "../lua/claimDeal.lua"),
  "utf8"
);

export async function claimDealAtomic(dealId, userId) {
  const inventoryKey = `deal:${dealId}:inventory`;
  const claimedKey = `deal:${dealId}:claimed`;

  const result = await redis.eval(
    luaScript,
    2,
    inventoryKey,
    claimedKey,
    userId
  );

  return result;
}
