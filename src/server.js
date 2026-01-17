import app from "./app.js";
import { loadEnv } from "./config/env.js";
import pool from "./config/db.js";
import redis from "./config/redis.js";
import dealRoutes from "./routes/deals.routes.js";
import { errorHandler } from "./utils/error.js";

app.use(errorHandler);

async function startServer() {
  loadEnv();
  
  await pool.query("SELECT 1");
  await redis.ping();
  
  // ✅ mount routes BEFORE listen
  app.use("/deals", dealRoutes);
  
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("❌ Failed to start server", err);
  process.exit(1);
});
