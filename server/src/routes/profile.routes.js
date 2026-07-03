import { Router } from "express";
import { body, validationResult } from "express-validator";
import { pool } from "../db/pool.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM profile WHERE id = 1");
  if (!rows[0]) return res.status(404).json({ error: "Profile not set up yet." });
  res.json(rows[0]);
});

router.put(
  "/",
  requireAuth,
  [
    body("name").optional().isString().trim().notEmpty(),
    body("title").optional().isString().trim().notEmpty(),
    body("tagline").optional().isString().trim(),
    body("bio").optional().isString().trim(),
    body("location").optional().isString().trim(),
    body("email").optional().isEmail(),
    body("phone").optional().isString().trim(),
    body("github_url").optional().isURL(),
    body("linkedin_url").optional().isURL(),
    body("resume_url").optional().isString(),
    body("photo_url").optional().isString(),
    body("achievements").optional().isArray()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const fields = [
      "name", "title", "tagline", "bio", "location", "email", "phone",
      "github_url", "linkedin_url", "resume_url", "photo_url", "achievements"
    ];
    const updates = [];
    const values = [];
    let i = 1;
    for (const f of fields) {
      if (req.body[f] !== undefined) {
        updates.push(`${f} = $${i++}`);
        values.push(req.body[f]);
      }
    }
    if (updates.length === 0) return res.status(400).json({ error: "No fields to update." });

    updates.push("updated_at = now()");
    const { rows } = await pool.query(
      `UPDATE profile SET ${updates.join(", ")} WHERE id = 1 RETURNING *`,
      values
    );
    res.json(rows[0]);
  }
);

export default router;
