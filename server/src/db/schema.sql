-- Enable gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS admin_users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS profile (
  id            INT PRIMARY KEY DEFAULT 1,
  name          TEXT NOT NULL,
  title         TEXT NOT NULL,
  tagline       TEXT NOT NULL,
  bio           TEXT NOT NULL,
  location      TEXT,
  email         TEXT,
  phone         TEXT,
  github_url    TEXT,
  linkedin_url  TEXT,
  resume_url    TEXT,
  photo_url     TEXT,
  achievements  TEXT[] NOT NULL DEFAULT '{}',
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT single_row CHECK (id = 1)
);

CREATE TABLE IF NOT EXISTS skills (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  category    TEXT NOT NULL DEFAULT 'general', -- language | frontend | backend | database | tool
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS services (
  id           SERIAL PRIMARY KEY,
  title        TEXT NOT NULL,
  description  TEXT NOT NULL,
  icon         TEXT NOT NULL DEFAULT 'code', -- maps to a lucide icon name on the client
  sort_order   INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS projects (
  id            SERIAL PRIMARY KEY,
  slug          TEXT UNIQUE NOT NULL,
  title         TEXT NOT NULL,
  summary       TEXT NOT NULL,
  description   TEXT NOT NULL,
  problem       TEXT,
  approach      TEXT,
  impact        TEXT,
  tech_stack    TEXT[] NOT NULL DEFAULT '{}',
  timeframe     TEXT,
  status        TEXT NOT NULL DEFAULT 'shipped', -- shipped | ongoing
  repo_url      TEXT,
  live_url      TEXT,
  featured      BOOLEAN NOT NULL DEFAULT false,
  sort_order    INT NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS experience (
  id           SERIAL PRIMARY KEY,
  org          TEXT NOT NULL,
  role         TEXT NOT NULL,
  period       TEXT NOT NULL,
  description  TEXT,
  kind         TEXT NOT NULL DEFAULT 'work', -- work | education
  sort_order   INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS messages (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  subject     TEXT,
  message     TEXT NOT NULL,
  read        BOOLEAN NOT NULL DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
