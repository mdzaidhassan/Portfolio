import { Router } from "express";
import { body, validationResult } from "express-validator";
import { pool } from "../db/pool.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const { featured } = req.query;
  const query = featured === "true"
    ? "SELECT * FROM projects WHERE featured = true ORDER BY sort_order ASC, id ASC"
    : "SELECT * FROM projects ORDER BY sort_order ASC, id ASC";
  const { rows } = await pool.query(query);
  res.json(rows);
});

router.get("/:slug", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM projects WHERE slug = $1", [req.params.slug]);
  if (!rows[0]) return res.status(404).json({ error: "Project not found." });
  res.json(rows[0]);
});

const validators = [
  body("slug").isString().trim().matches(/^[a-z0-9-]+$/).withMessage("Slug must be lowercase, numbers and dashes only."),
  body("title").isString().trim().notEmpty(),
  body("summary").isString().trim().notEmpty(),
  body("description").isString().trim().notEmpty(),
  body("tech_stack").optional().isArray(),
  body("featured").optional().isBoolean(),
  body("status").optional().isIn(["shipped", "ongoing"]),
  body("repo_url").optional({ checkFalsy: true }).isURL(),
  body("live_url").optional({ checkFalsy: true }).isURL()
];

router.post("/", requireAuth, validators, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const {
    slug, title, summary, description, problem = null, approach = null, impact = null,
    tech_stack = [], timeframe = null, status = "shipped", repo_url = null, live_url = null,
    featured = false, sort_order = 0
  } = req.body;

  try {
    const { rows } = await pool.query(
      `INSERT INTO projects (slug, title, summary, description, problem, approach, impact, tech_stack, timeframe, status, repo_url, live_url, featured, sort_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14) RETURNING *`,
      [slug, title, summary, description, problem, approach, impact, tech_stack, timeframe, status, repo_url, live_url, featured, sort_order]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === "23505") return res.status(409).json({ error: "A project with that slug already exists." });
    throw err;
  }
});

router.put("/:id", requireAuth, validators, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const {
    slug, title, summary, description, problem = null, approach = null, impact = null,
    tech_stack = [], timeframe = null, status = "shipped", repo_url = null, live_url = null,
    featured = false, sort_order = 0
  } = req.body;

  const { rows } = await pool.query(
    `UPDATE projects SET slug=$1, title=$2, summary=$3, description=$4, problem=$5, approach=$6, impact=$7,
       tech_stack=$8, timeframe=$9, status=$10, repo_url=$11, live_url=$12, featured=$13, sort_order=$14
     WHERE id=$15 RETURNING *`,
    [slug, title, summary, description, problem, approach, impact, tech_stack, timeframe, status, repo_url, live_url, featured, sort_order, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: "Project not found." });
  res.json(rows[0]);
});

router.delete("/:id", requireAuth, async (req, res) => {
  const { rowCount } = await pool.query("DELETE FROM projects WHERE id=$1", [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: "Project not found." });
  res.status(204).end();
});

export default router;
