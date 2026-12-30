import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import itemRoutes from "./routes/itemRoutes.js";
import claimRoutes from "./routes/claimRoutes.js";
import communicationRoutes from "./routes/communicationRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import matchingRoutes from "./routes/matchingRoutes.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    const isVercelDeployment = /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin || "");
    if (!origin || allowedOrigins.includes(origin) || isVercelDeployment) {
      return callback(null, true);
    }
    return callback(new Error("Origin not allowed by CORS"));
  }
}));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    api: "running",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api", communicationRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/matches", matchingRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  const status = error.name === "ValidationError" ? 400 : error.code === 11000 ? 409 : 500;
  res.status(status).json({ success: false, message: status === 500 ? "Something went wrong on the server." : error.message });
});

async function start() {
  if (process.env.MONGODB_URI) {
    try { await connectDatabase(); }
    catch (error) { console.error("MongoDB connection failed:", error.message); }
  } else {
    console.warn("MONGODB_URI is missing. API started without database access.");
  }
  app.listen(port, () => console.log(`FindIt API listening on port ${port}`));
}

start();
