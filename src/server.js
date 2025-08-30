// server.js
const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

// ---- security + parsing
app.use(express.json());
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN || true,
    methods: ["POST", "OPTIONS"],
  })
);

// ---- helpers
function normalizeIndianMobile(input) {
  // Keep digits only
  let n = String(input || "").replace(/\D/g, "");
  // Strip leading 91 or 0
  if (n.startsWith("91") && n.length === 12) n = n.slice(2);
  if (n.startsWith("0") && n.length === 11) n = n.slice(1);
  // Must be 10 digits, starting 6-9 (typical pattern)
  if (!/^[6-9]\d{9}$/.test(n)) return null;
  return n; // Fast2SMS expects plain 10-digit, comma-separated
}

// ---- route
app.post("/api/sms/send", async (req, res) => {
  try {
    const { number, message } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ success: false, error: "Message is required" });
    }

    const mobile = normalizeIndianMobile(number);
    if (!mobile) {
      return res.status(400).json({ success: false, error: "Invalid Indian mobile number" });
    }

    // Fast2SMS quick route payload
    const payload = {
      route: "q",                // quick message route
      language: "english",
      message,
      numbers: mobile,           // comma-separated list also supported
      // If your Fast2SMS account requires these, uncomment & set:
      // sender_id: "XXXXXX",
      // flash: "0",
      // DLT compulsory in production: template_id: "your_dlt_template_id"
    };

    const response = await axios.post(
      "https://www.fast2sms.com/dev/bulkV2",
      payload,
      {
        headers: {
          authorization: process.env.FAST2SMS_API_KEY,
          "Content-Type": "application/json",
        },
        timeout: 15000,
      }
    );

    return res.json({ success: true, result: response.data });
  } catch (err) {
    // Return readable error
    return res.status(500).json({
      success: false,
      error: err?.response?.data || err.message || "Unknown error",
    });
  }
});

// ---- start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ SMS server running on http://localhost:${PORT}`));
