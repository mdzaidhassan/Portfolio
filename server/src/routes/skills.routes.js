import { Router } from "express";
import { body, validationResult } from "express-validator";
import { pool } from "../db/pool.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM skills ORDER BY sort_order ASC, id ASC");
  res.json(rows);
});

const validators = [
  body("name").isString().trim().notEmpty(),
  body("category").optional().isString().trim(),
  body("sort_order").optional().isInt()
];

router.post("/", requireAuth, validators, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, category = "general", sort_order = 0 } = req.body;
  const { rows } = await pool.query(
    "INSERT INTO skills (name, category, sort_order) VALUES ($1,$2,$3) RETURNING *",
    [name, category, sort_order]
  );
  res.status(201).json(rows[0]);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const { rowCount } = await pool.query("DELETE FROM skills WHERE id=$1", [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: "Skill not found." });
  res.status(204).end();
});

export default router;
