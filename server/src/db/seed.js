import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { pool } from "./pool.js";

dotenv.config();

const profile = {
  name: "Md Zaid Hassan",
  title: "Full-Stack Developer (PERN) & AI Integrator",
  tagline:
    "I build full-stack products on Postgres, Express, React and Node — then teach them to think with AI.",
  bio: "I'm a final-year Computer Science & Engineering student at Haldia Institute of Technology and a full-stack developer who works mainly in the PERN stack. I like taking a project from an empty repo to something real people can click through: a Postgres schema that holds together, an API that fails politely, and a React interface that doesn't get in the way. Lately most of what I build has an AI layer in it too — recommendation logic, a RAG-powered chatbot, task decomposition from a single sentence — because that's the part of the stack I'm most curious about right now. I'm still early in my career and I know it; what I bring is speed of learning, a habit of shipping working software on a deadline, and enough curiosity to keep pulling threads until I understand how something actually works.",
  location: "Haldia, West Bengal, India",
  email: "mdzaidhassan2020@gmail.com",
  phone: "+91 6207350515",
  github_url: "https://github.com/mdzaidhassan",
  linkedin_url: "https://www.linkedin.com/in/md-zaid-hassan-b9267228a/",
  resume_url: "/resume-md-zaid-hassan.pdf",
  photo_url: "/profile.jpg",
  achievements: [
    "Solved 80+ DSA problems on LeetCode and 50+ on GeeksforGeeks",
    "AI Fluency: Framework & Foundations, and AI Fluency for Students — Anthropic",
    "Full-Stack Web Development Bootcamp — Udemy",
    "Python and Soft Skills Development certifications — NPTEL (2024)",
    "Class Representative, 2023–24",
    "Active member, Computer Society of India — helped organize 3 technical workshops",
    "Life's Good Merit-cum-Scholarship, 2024–2025",
    "Qualifier, Bit N Bites coding competition — ISTE, HIT"
  ]
};

const skills = [
  { name: "JavaScript", category: "language", sort_order: 1 },
  { name: "Python", category: "language", sort_order: 2 },
  { name: "C++", category: "language", sort_order: 3 },
  { name: "React.js", category: "frontend", sort_order: 4 },
  { name: "HTML5 / CSS3", category: "frontend", sort_order: 5 },
  { name: "Node.js", category: "backend", sort_order: 6 },
  { name: "Express.js", category: "backend", sort_order: 7 },
  { name: "REST APIs", category: "backend", sort_order: 8 },
  { name: "JWT Authentication", category: "backend", sort_order: 9 },
  { name: "PostgreSQL", category: "database", sort_order: 10 },
  { name: "LangChain", category: "ai", sort_order: 11 },
  { name: "LLMs & RAG", category: "ai", sort_order: 12 },
  { name: "Prompt Engineering", category: "ai", sort_order: 13 },
  { name: "Git & GitHub", category: "tool", sort_order: 14 },
  { name: "Postman", category: "tool", sort_order: 15 }
];

const services = [
  {
    title: "Full-Stack Web Development",
    description:
      "Responsive, scalable web applications built end to end on PostgreSQL, Express.js, React and Node.js.",
    icon: "layers",
    sort_order: 1
  },
  {
    title: "REST API Development",
    description:
      "Secure, well-structured REST APIs with authentication, validation and clean database integration.",
    icon: "server",
    sort_order: 2
  },
  {
    title: "Frontend Development",
    description:
      "Modern, responsive, interactive interfaces built with React, HTML, CSS and JavaScript.",
    icon: "layout",
    sort_order: 3
  },
  {
    title: "Backend Development",
    description:
      "Robust server-side logic, business rules, authentication and database management with Node.js and Express.",
    icon: "cpu",
    sort_order: 4
  },
  {
    title: "Database Design",
    description:
      "Relational database design in PostgreSQL, with query optimization and efficient data models.",
    icon: "database",
    sort_order: 5
  },
  {
    title: "Authentication & Security",
    description:
      "JWT authentication, password hashing, role-based access control and secure API practices.",
    icon: "shield",
    sort_order: 6
  },
  {
    title: "AI Integration",
    description:
      "AI features built into web apps — chatbots, content generation, task assistance and automation via Gemini or OpenAI-style APIs.",
    icon: "sparkles",
    sort_order: 7
  },
  {
    title: "Deployment",
    description:
      "Full-stack deployment on Vercel, Render, Railway or similar cloud platforms.",
    icon: "cloud",
    sort_order: 8
  },
  {
    title: "Performance Optimization",
    description:
      "Faster apps through efficient API design, database tuning, caching and React best practices.",
    icon: "gauge",
    sort_order: 9
  },
  {
    title: "Bug Fixing & Maintenance",
    description:
      "Debugging, refactoring and ongoing maintenance to keep an existing codebase healthy.",
    icon: "wrench",
    sort_order: 10
  }
];

const projects = [
  {
    slug: "last-minute-life-saver",
    title: "Last Minute Life Saver",
    summary: "An AI task manager that turns one typed or spoken sentence into a scheduled, trackable task.",
    description:
      "A productivity web app built on the PERN stack, designed around a simple idea: most task managers ask you to do the organizing yourself. This one does the first pass for you. Type or speak a task, and it's broken down into actionable steps, scheduled against your deadlines, and tracked through to completion.",
    problem:
      "Task managers are only as useful as the discipline it takes to fill them in properly — most people abandon them within a week because entering and structuring tasks is itself a chore.",
    approach:
      "Built secure authentication with JWT, then layered AI-assisted task decomposition on top of a Postgres-backed scheduling engine — including a voice-to-task input path so a task can be captured in seconds, not minutes.",
    impact:
      "Reduced task entry to a single sentence (typed or spoken), with real-time tracking of pending vs. completed work to keep the system honest about actual progress.",
    tech_stack: ["React", "Node.js", "Express.js", "PostgreSQL", "JWT", "Web Speech API"],
    timeframe: "2026",
    status: "ongoing",
    repo_url: "https://github.com/mdzaidhassan",
    live_url: null,
    featured: true,
    sort_order: 1
  },
  {
    slug: "ai-ecommerce-platform",
    title: "AI-Enabled Full-Stack E-Commerce Application",
    summary: "A full-stack storefront with a scalable REST API and AI-powered product recommendations.",
    description:
      "A complete e-commerce application built over a focused six-week sprint, covering everything from schema design to a responsive storefront UI. The goal was a system that felt production-shaped, not a tutorial clone: real relational modeling, a proper API layer, and a recommendation feature that goes beyond static 'related items' lists.",
    problem:
      "Generic e-commerce demos tend to stop at CRUD — list products, add to cart, checkout — without the layer that actually drives engagement: helping a shopper find what they didn't know they wanted.",
    approach:
      "Designed a scalable RESTful API on Express and PostgreSQL, paired with a responsive React frontend, then integrated AI-powered product recommendations into the browsing flow.",
    impact:
      "Delivered a working, end-to-end storefront in six weeks with a recommendation layer built to increase engagement rather than just display inventory.",
    tech_stack: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    timeframe: "2025 · 6-week build",
    status: "shipped",
    repo_url: "https://github.com/mdzaidhassan",
    live_url: null,
    featured: true,
    sort_order: 2
  },
  {
    slug: "health-assistant",
    title: "Health Assistant",
    summary: "A GenAI healthcare chatbot that reasons through multi-step queries with RAG.",
    description:
      "An AI-powered health assistant that gives interactive, context-aware answers to health-related questions, built on Streamlit with a LangChain-orchestrated reasoning pipeline underneath.",
    problem:
      "Most chatbot demos answer a single question well and fall apart on anything requiring follow-through — a real health query usually needs context carried across several steps.",
    approach:
      "Implemented Retrieval-Augmented Generation with NLP and transformer models for context-aware responses, then added ReAct and LangGraph on top for multi-step reasoning and workflow orchestration.",
    impact:
      "Improved response accuracy and coherence on multi-step health queries compared to a single-shot prompt-and-answer chatbot.",
    tech_stack: ["Streamlit", "LangChain", "LangGraph", "RAG", "NLP", "Python"],
    timeframe: "April 2026 – Ongoing",
    status: "ongoing",
    repo_url: "https://github.com/mdzaidhassan",
    live_url: null,
    featured: false,
    sort_order: 3
  }
];

const experience = [
  {
    org: "InAmigos Foundation",
    role: "AI Web Development Intern",
    period: "Jun 2026 – Present",
    description:
      "Improving the foundation's website — updating features, refining the design, and making it run faster — plus general technical support and portfolio project builds.",
    kind: "work",
    sort_order: 1
  },
  {
    org: "Visteon",
    role: "Visteon Scholar Program",
    period: "Jan 2026 – Present",
    description:
      "Structured training in automotive software development, embedded systems and embedded C++, with assessments passed to qualify for Phase 2.",
    kind: "work",
    sort_order: 2
  },
  {
    org: "QSpiders",
    role: "Generative AI Intern",
    period: "Jan 2026",
    description:
      "Built a foundation in Generative AI, prompt engineering and LLMs; shipped small AI projects automating text-generation tasks in Python.",
    kind: "work",
    sort_order: 3
  },
  {
    org: "Haldia Institute of Technology",
    role: "B.Tech, Computer Science & Engineering",
    period: "Sep 2023 – Jun 2027 · CGPA 7.90",
    description: null,
    kind: "education",
    sort_order: 4
  },
  {
    org: "Gyan Bharti Global School, Gaya (CBSE)",
    role: "Intermediate (PCM)",
    period: "2022 · 79.2%",
    description: null,
    kind: "education",
    sort_order: 5
  }
];

async function main() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await client.query(
      `INSERT INTO profile (id, name, title, tagline, bio, location, email, phone, github_url, linkedin_url, resume_url, photo_url, achievements)
       VALUES (1, $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       ON CONFLICT (id) DO UPDATE SET
         name=$1, title=$2, tagline=$3, bio=$4, location=$5, email=$6, phone=$7,
         github_url=$8, linkedin_url=$9, resume_url=$10, photo_url=$11, achievements=$12, updated_at=now()`,
      [
        profile.name, profile.title, profile.tagline, profile.bio, profile.location,
        profile.email, profile.phone, profile.github_url, profile.linkedin_url,
        profile.resume_url, profile.photo_url, profile.achievements
      ]
    );

    await client.query("DELETE FROM skills");
    for (const s of skills) {
      await client.query(
        "INSERT INTO skills (name, category, sort_order) VALUES ($1,$2,$3)",
        [s.name, s.category, s.sort_order]
      );
    }

    await client.query("DELETE FROM services");
    for (const s of services) {
      await client.query(
        "INSERT INTO services (title, description, icon, sort_order) VALUES ($1,$2,$3,$4)",
        [s.title, s.description, s.icon, s.sort_order]
      );
    }

    await client.query("DELETE FROM projects");
    for (const p of projects) {
      await client.query(
        `INSERT INTO projects (slug, title, summary, description, problem, approach, impact, tech_stack, timeframe, status, repo_url, live_url, featured, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
        [
          p.slug, p.title, p.summary, p.description, p.problem, p.approach, p.impact,
          p.tech_stack, p.timeframe, p.status, p.repo_url, p.live_url, p.featured, p.sort_order
        ]
      );
    }

    await client.query("DELETE FROM experience");
    for (const e of experience) {
      await client.query(
        "INSERT INTO experience (org, role, period, description, kind, sort_order) VALUES ($1,$2,$3,$4,$5,$6)",
        [e.org, e.role, e.period, e.description, e.kind, e.sort_order]
      );
    }

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (adminEmail && adminPassword) {
      const hash = await bcrypt.hash(adminPassword, 12);
      await client.query(
        `INSERT INTO admin_users (email, password_hash) VALUES ($1,$2)
         ON CONFLICT (email) DO UPDATE SET password_hash=$2`,
        [adminEmail, hash]
      );
      console.log(`Admin account ready for ${adminEmail}`);
    } else {
      console.warn("ADMIN_EMAIL / ADMIN_PASSWORD not set — skipped creating admin account.");
    }

    await client.query("COMMIT");
    console.log("Seed complete.");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
