// backend/routes/executeRoutes.js
import express from "express";
import fetch from "node-fetch";

const router = express.Router();

// POST /api/execute
router.post("/", async (req, res) => {
  const { language, code, input } = req.body;

  try {
    const response = await fetch(
      "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-RapidAPI-Key": process.env.JUDGE0_API_KEY,
          "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
        },
        body: JSON.stringify({
          source_code: code,
          stdin: input || "",
          language_id: getLanguageId(language),
        }),
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Code execution failed" });
  }
});

// Language mapping
function getLanguageId(lang) {
  const map = {
    cpp: 54,
    c: 50,
    python: 71,
    java: 62,
    javascript: 63,
  };
  return map[lang] || 63;
}

export default router;
