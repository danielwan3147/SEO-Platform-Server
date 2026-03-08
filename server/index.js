import express from "express";
import cors from "cors";
import { runOnPageCheck } from "./on-page-check.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post("/api/on-page-check", async (req, res) => {
  const { url, useHeadless } = req.body || {};
  if (!url || typeof url !== "string") {
    return res.status(400).json({ success: false, error: "URL is required" });
  }
  const result = await runOnPageCheck(url.trim(), Boolean(useHeadless));
  if (result.success) {
    return res.json(result);
  }
  return res.status(500).json(result);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
