import { useEffect, useState } from "react";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import { api } from "../lib/api";

export default function Work() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.get("/projects").then(setProjects).catch(() => setError(true));
  }, []);

  return (
    <div className="pt-40 pb-28">
      <section className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-3">Work</p>
          <h1 className="font-display text-4xl md:text-6xl tracking-tight max-w-2xl">
            Projects, in the order I'd walk you through them.
          </h1>
          <p className="mt-6 text-lg text-ink-soft max-w-xl">
            Each one is a real build — schema, API and interface — not a tutorial clone.
          </p>
        </Reveal>

        <div className="mt-16">
          {error && (
            <p className="text-ink-soft py-10">
              Couldn't reach the API — make sure the server is running.
            </p>
          )}
          {!error && projects.length === 0 && <p className="text-ink-soft py-10">Loading projects…</p>}
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
