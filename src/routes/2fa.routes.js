import express from "express";
import { users } from "../data.js";

const router = express.Router();

// POST /api/2fa/verify/:id
router.post("/verify/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const { code } = req.body;
  if (!code) return res.status(400).json({ error: "Missing code" });

  const now = Date.now();

  if (now > user.twoFAExpires) {
    return res.status(401).json({ error: "Code expired" });
  }

  if (String(code) !== String(user.twoFACode)) {
    return res.status(401).json({ error: "Invalid code" });
  }

  // Success: clear the code and expiry
  user.twoFACode = null;
  user.twoFAExpires = null;

  res.json({ success: true, message: "2FA verified" });
});

export default router;

// POST /api/2fa/send/:id
router.post("/send/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  // Generate random 6-digit code
  const code = Math.floor(100000 + Math.random() * 900000).toString();

  // Save code and expiry (2 minutes)
  user.twoFACode = code;
  user.twoFAExpires = Date.now() + 2 * 60 * 1000;

  // Simulate sending email (for now just log it)
  console.log(`Email to ${user.email}: Your 2FA code is ${code}`);

  res.json({ message: "2FA code sent to email" });
});
