import pool from "../config/db.js";

export async function findNearbyDeals(lat, long, radiusKm) {
  const { rows } = await pool.query(
    `
    SELECT
      id AS deal_id,
      merchant_id,
      title,
      lat,
      long,
      inventory_remaining,
      valid_until,
      (
        6371 * acos(
          cos(radians($1)) *
          cos(radians(lat)) *
          cos(radians(long) - radians($2)) +
          sin(radians($1)) *
          sin(radians(lat))
        )
      ) AS distance_km
    FROM deals
    WHERE valid_until > NOW()
    HAVING (
      6371 * acos(
        cos(radians($1)) *
        cos(radians(lat)) *
        cos(radians(long) - radians($2)) +
        sin(radians($1)) *
        sin(radians(lat))
      )
    ) <= $3
    ORDER BY distance_km;
    `,
    [lat, long, radiusKm]
  );

  return rows;
}
