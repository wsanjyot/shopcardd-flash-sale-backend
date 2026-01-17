import express from "express";
import dealsRoutes from "./routes/deals.routes.js";
import healthRoutes from "./routes/health.routes.js";

const app = express();

app.use(express.json());

app.use("/health", healthRoutes);
app.use("/deals", dealsRoutes);

// Global error handler (basic for now)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    status: "fail",
    message: err.message || "Internal Server Error",
  });
});

export default app;
