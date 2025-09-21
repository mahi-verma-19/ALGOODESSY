import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import challengeRoutes from "./routes/challengeRoutes.js";
import executeRoutes from "./routes/executeRoutes.js"; // ✅ add this

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Simple test route
app.get("/", (req, res) => {
  res.send("Algoodyseeey Backend API is running...");
});

// Routes
app.use("/api", authRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/execute", executeRoutes); // ✅ mount new route

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
