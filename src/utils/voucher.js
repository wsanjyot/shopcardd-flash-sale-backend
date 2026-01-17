import crypto from "crypto";

export function generateVoucherCode(dealId, userId) {
  const raw = `${dealId}:${userId}:${Date.now()}`;
  return crypto
    .createHash("sha256")
    .update(raw)
    .digest("hex")
    .substring(0, 10)
    .toUpperCase();
}
