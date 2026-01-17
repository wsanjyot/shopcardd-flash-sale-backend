import { randomUUID } from "crypto";
import pool from "../config/db.js";
import { claimDealAtomic } from "../services/claim.service.js";
import { generateVoucherCode } from "../utils/voucher.js";

export async function claimDeal(req, res) {
  const { dealId } = req.params;
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({
      status: "fail",
      reason: "userId is required",
    });
  }

  try {
    /* 1️⃣ Redis atomic claim (SOURCE OF TRUTH) */
    const result = await claimDealAtomic(dealId, userId);

    if (result === "ALREADY_CLAIMED") {
      return res.status(409).json({
        status: "fail",
        reason: "User already claimed this deal",
      });
    }

    if (result === "SOLD_OUT") {
      return res.status(409).json({
        status: "fail",
        reason: "Deal sold out",
      });
    }

    if (result === "DEAL_NOT_FOUND") {
      return res.status(404).json({
        status: "fail",
        reason: "Deal not found",
      });
    }

    /* 2️⃣ Generate voucher */
    const voucherCode = generateVoucherCode(dealId, userId);

    /* 3️⃣ Persist claim + sync inventory in PostgreSQL */
    await pool.query("BEGIN");

    try {
      // Insert claim (idempotent safety via UNIQUE constraint)
      await pool.query(
        `
        INSERT INTO claims (id, deal_id, user_id, voucher_code)
        VALUES ($1, $2, $3, $4)
        `,
        [randomUUID(), dealId, userId, voucherCode]
      );

      // Sync remaining inventory
      await pool.query(
        `
        UPDATE deals
        SET total_vouchers = total_vouchers - 1
        WHERE id = $1 AND total_vouchers > 0
        `,
        [dealId]
      );

      await pool.query("COMMIT");
    } catch (dbErr) {
      await pool.query("ROLLBACK");
      throw dbErr;
    }

    /* 4️⃣ Success */
    return res.status(200).json({
      status: "success",
      voucher_code: voucherCode,
    });
  } catch (err) {
    console.error("❌ Claim error:", err);

    return res.status(500).json({
      status: "fail",
      reason: "Internal server error",
    });
  }
}
