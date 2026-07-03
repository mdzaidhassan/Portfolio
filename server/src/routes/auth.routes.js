import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import { body, validationResult } from "express-validator";
import { pool } from "../db/pool.js";

const router = Router();

// Slow down brute-force attempts on the admin login.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please try again in 15 minutes." }
});

router.post(
  "/login",
  loginLimiter,
  [body("email").isEmail().normalizeEmail(), body("password").isString().notEmpty()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: "Enter a valid email and password." });
    }

    const { email, password } = req.body;
    const { rows } = await pool.query("SELECT * FROM admin_users WHERE email = $1", [email]);
    const admin = rows[0];

    // Constant-shape response whether or not the account exists, to avoid user enumeration.
    const genericError = { error: "Incorrect email or password." };
    if (!admin) return res.status(401).json(genericError);

    const valid = await bcrypt.compare(password, admin.password_hash);
    if (!valid) return res.status(401).json(genericError);

    const token = jwt.sign({ sub: admin.id, email: admin.email }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d"
    });

    res.json({ token, email: admin.email });
  }
);

export default router;
