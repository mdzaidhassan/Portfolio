import { Router } from "express";
import rateLimit from "express-rate-limit";
import { body, validationResult } from "express-validator";
import { pool } from "../db/pool.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

// Keep the contact form from being used as a spam cannon.
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many messages sent from this device. Please try again later." }
});

router.post(
  "/",
  contactLimiter,
  [
    body("name").isString().trim().isLength({ min: 1, max: 120 }),
    body("email").isEmail().normalizeEmail(),
    body("subject").optional({ checkFalsy: true }).isString().trim().isLength({ max: 200 }),
    body("message").isString().trim().isLength({ min: 10, max: 5000 })
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: "Please fill in a valid name, email and message.", details: errors.array() });
    }

    const { name, email, subject = null, message } = req.body;
    const { rows } = await pool.query(
      "INSERT INTO messages (name, email, subject, message) VALUES ($1,$2,$3,$4) RETURNING id, created_at",
      [name, email, subject, message]
    );

    // Optional: forward via Resend if configured. Never let email failure break the request.
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            from: "Portfolio Contact Form <onboarding@resend.dev>",
            to: [process.env.CONTACT_TO_EMAIL],
            reply_to: email,
            subject: `New portfolio message: ${subject || "No subject"}`,
            text: `From: ${name} <${email}>\n\n${message}`
          })
        });
      } catch (err) {
        console.error("Failed to forward contact email (message was still saved):", err.message);
      }
    }

    res.status(201).json({ ok: true, id: rows[0].id });
  }
);

// Admin inbox — view submitted messages.
router.get("/", requireAuth, async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM messages ORDER BY created_at DESC");
  res.json(rows);
});

router.patch("/:id/read", requireAuth, async (req, res) => {
  const { rows } = await pool.query(
    "UPDATE messages SET read = true WHERE id = $1 RETURNING *",
    [req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Message not found." });
  res.json(rows[0]);
});

export default router;
