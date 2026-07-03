import { useEffect, useState, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import { api } from "../lib/api";

const StackScene = lazy(() => import("../components/StackScene"));

const STACK_WORDS = [
  "PostgreSQL", "Express.js", "React", "Node.js", "JWT Auth", "REST APIs",
  "LangChain", "RAG", "Tailwind", "Git"
];

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    Promise.all([api.get("/projects?featured=true"), api.get("/profile")])
      .then(([p, prof]) => {
        setProjects(p);
        setProfile(prof);
      })
      .catch(() => setLoadError(true));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-6 md:px-10 pt-40 pb-24 md:pt-48 md:pb-32">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <Reveal>
            <p className="eyebrow mb-6">Full-Stack Developer · PERN + AI</p>
            <h1 className="font-display text-[13vw] leading-[0.95] md:text-[5.2rem] tracking-tight">
              Md Zaid
              <br />
              Hassan
            </h1>
            <p className="mt-8 text-lg md:text-xl text-ink-soft max-w-lg">
              {profile?.tagline ||
                "I build full-stack products on Postgres, Express, React and Node — then teach them to think with AI."}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 rounded-full font-medium hover:bg-accent transition-colors"
              >
                See the work <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 rounded-full font-medium hover:bg-ink hover:text-paper transition-colors"
              >
                Start a project
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="h-[340px] md:h-[440px] -mx-6 md:mx-0">
            <Suspense fallback={<div className="h-full w-full" />}>
              <StackScene />
            </Suspense>
          </Reveal>
        </div>
      </section>

      {/* Marquee stack strip */}
      <div className="border-y border-line py-5 overflow-hidden">
        <div className="flex w-max animate-marquee gap-10">
          {[...STACK_WORDS, ...STACK_WORDS].map((word, i) => (
            <span key={i} className="font-mono text-sm text-ink-faint uppercase tracking-wide whitespace-nowrap">
              {word} <span className="text-line ml-10">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* Intro line */}
      <section className="mx-auto max-w-6xl px-6 md:px-10 py-28">
        <Reveal>
          <p className="font-display text-2xl md:text-4xl leading-snug max-w-3xl">
            Final-year CS engineering student who ships working software, not tutorials.
            Every project below is a real Postgres schema, a real API, and an interface
            built to actually be used — with an AI layer where it genuinely helps.
          </p>
        </Reveal>
      </section>

      {/* Featured work */}
      <section className="mx-auto max-w-6xl px-6 md:px-10 pb-28">
        <Reveal className="flex items-end justify-between mb-2">
          <div>
            <p className="eyebrow mb-3">Selected work</p>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight">Featured projects</h2>
          </div>
          <Link to="/work" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent">
            View all <ArrowUpRight size={15} />
          </Link>
        </Reveal>

        <div className="mt-8">
          {loadError && (
            <p className="text-ink-soft py-10">
              Couldn't reach the API — make sure the server is running and <code className="font-mono text-sm">VITE_API_URL</code> is set correctly.
            </p>
          )}
          {!loadError && projects.length === 0 && (
            <p className="text-ink-soft py-10">Loading featured projects…</p>
          )}
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <Reveal>
            <h2 className="font-display text-3xl md:text-5xl tracking-tight max-w-xl">
              Have a build in mind? Let's put a real stack under it.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-accent text-paper px-7 py-4 rounded-full font-medium hover:bg-ink transition-colors whitespace-nowrap"
            >
              Get in touch <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
