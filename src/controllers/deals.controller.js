import pool from "../config/db.js";

export async function discoverDeals(req, res) {
  try {
    const { lat, long, radius } = req.query;

    // keep validation so API shape stays same
    if (!lat || !long || !radius) {
      return res.status(400).json({
        status: "fail",
        reason: "lat, long, radius are required",
      });
    }

    const { rows } = await pool.query(
      `
      SELECT
        id AS deal_id,
        merchant_id,
        title,
        lat,
        long,
        total_vouchers,
        valid_until
      FROM deals
      WHERE valid_until > NOW()
        AND total_vouchers > 0
      ORDER BY created_at DESC
      `
    );

    return res.json({
      status: "success",
      count: rows.length,
      deals: rows,
    });
  } catch (err) {
    console.error("Discovery error:", err);
    return res.status(500).json({ status: "fail" });
  }
}
