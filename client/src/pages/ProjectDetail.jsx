import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Reveal from "../components/Reveal";
import { api } from "../lib/api";

function Block({ eyebrow, children }) {
  if (!children) return null;
  return (
    <div className="border-t border-line py-10">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <p className="text-lg md:text-xl leading-relaxed text-ink-soft max-w-2xl">{children}</p>
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setProject(null);
    setNotFound(false);
    api.get(`/projects/${slug}`).then(setProject).catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) {
    return (
      <div className="pt-48 pb-28 mx-auto max-w-6xl px-6 md:px-10 text-center">
        <p className="font-display text-3xl mb-4">Project not found.</p>
        <Link to="/work" className="text-accent inline-flex items-center gap-1.5">
          <ArrowLeft size={16} /> Back to work
        </Link>
      </div>
    );
  }

  if (!project) {
    return <div className="pt-48 pb-28 mx-auto max-w-6xl px-6 md:px-10 text-ink-soft">Loading…</div>;
  }

  return (
    <div className="pt-40 pb-28">
      <section className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <Link to="/work" className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-accent mb-10">
            <ArrowLeft size={15} /> All projects
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono text-[11px] uppercase tracking-wide text-accent bg-accent-soft px-2.5 py-1 rounded-full">
              {project.status === "ongoing" ? "Ongoing" : "Shipped"}
            </span>
            {project.timeframe && (
              <span className="font-mono text-xs text-ink-faint uppercase tracking-wide">{project.timeframe}</span>
            )}
          </div>
          <h1 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl">{project.title}</h1>
          <p className="mt-6 text-lg text-ink-soft max-w-2xl">{project.summary}</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {(project.tech_stack || []).map((t) => (
              <span key={t} className="font-mono text-[11px] uppercase tracking-wide text-ink-soft bg-surface px-2.5 py-1 rounded-full">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-ink px-5 py-3 rounded-full text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
              >
                <Github size={16} /> View code
              </a>
            )}
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 rounded-full text-sm font-medium hover:bg-accent transition-colors"
              >
                Live demo <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </Reveal>

        <div className="mt-16">
          <Block eyebrow="The problem">{project.problem}</Block>
          <Block eyebrow="The approach">{project.approach}</Block>
          <Block eyebrow="The impact">{project.impact}</Block>
          <Block eyebrow="In detail">{project.description}</Block>
        </div>
      </section>
    </div>
  );
}
