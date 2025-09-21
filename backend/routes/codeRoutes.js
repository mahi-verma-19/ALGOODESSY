import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

// POST /api/execute
router.post("/execute", async (req, res) => {
  const { source_code, language_id, stdin } = req.body;

  try {
    const response = await axios.post(
      `https://${process.env.JUDGE0_API_HOST}/submissions?base64_encoded=true&wait=true&fields=*`,
      {
        source_code: Buffer.from(source_code).toString("base64"),
        language_id,
        stdin: Buffer.from(stdin || "").toString("base64"),
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-rapidapi-host": process.env.JUDGE0_API_HOST,
          "x-rapidapi-key": process.env.JUDGE0_API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("Judge0 API error:", error.response?.data || error.message);
    res.status(500).json({ error: "Code execution failed" });
  }
});

export default router;
