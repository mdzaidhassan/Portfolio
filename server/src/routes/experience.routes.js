import { Router } from "express";
import { body, validationResult } from "express-validator";
import { pool } from "../db/pool.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM experience ORDER BY sort_order ASC, id ASC");
  res.json(rows);
});

const validators = [
  body("org").isString().trim().notEmpty(),
  body("role").isString().trim().notEmpty(),
  body("period").isString().trim().notEmpty(),
  body("description").optional({ checkFalsy: true }).isString(),
  body("kind").optional().isIn(["work", "education"]),
  body("sort_order").optional().isInt()
];

router.post("/", requireAuth, validators, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { org, role, period, description = null, kind = "work", sort_order = 0 } = req.body;
  const { rows } = await pool.query(
    "INSERT INTO experience (org, role, period, description, kind, sort_order) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
    [org, role, period, description, kind, sort_order]
  );
  res.status(201).json(rows[0]);
});

router.put("/:id", requireAuth, validators, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { org, role, period, description = null, kind = "work", sort_order = 0 } = req.body;
  const { rows } = await pool.query(
    "UPDATE experience SET org=$1, role=$2, period=$3, description=$4, kind=$5, sort_order=$6 WHERE id=$7 RETURNING *",
    [org, role, period, description, kind, sort_order, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Entry not found." });
  res.json(rows[0]);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const { rowCount } = await pool.query("DELETE FROM experience WHERE id=$1", [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: "Entry not found." });
  res.status(204).end();
});

export default router;
