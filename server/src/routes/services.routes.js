import { Router } from "express";
import { body, validationResult } from "express-validator";
import { pool } from "../db/pool.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM services ORDER BY sort_order ASC, id ASC");
  res.json(rows);
});

const validators = [
  body("title").isString().trim().notEmpty(),
  body("description").isString().trim().notEmpty(),
  body("icon").optional().isString().trim(),
  body("sort_order").optional().isInt()
];

router.post("/", requireAuth, validators, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { title, description, icon = "code", sort_order = 0 } = req.body;
  const { rows } = await pool.query(
    "INSERT INTO services (title, description, icon, sort_order) VALUES ($1,$2,$3,$4) RETURNING *",
    [title, description, icon, sort_order]
  );
  res.status(201).json(rows[0]);
});

router.put("/:id", requireAuth, validators, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { title, description, icon = "code", sort_order = 0 } = req.body;
  const { rows } = await pool.query(
    "UPDATE services SET title=$1, description=$2, icon=$3, sort_order=$4 WHERE id=$5 RETURNING *",
    [title, description, icon, sort_order, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Service not found." });
  res.json(rows[0]);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const { rowCount } = await pool.query("DELETE FROM services WHERE id=$1", [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: "Service not found." });
  res.status(204).end();
});

export default router;
