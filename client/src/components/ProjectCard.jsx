import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project, index = 0 }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className="group block border-t border-line py-10 first:border-t-0"
    >
      <div className="flex flex-col md:flex-row md:items-baseline gap-3 md:gap-8">
        <span className="font-mono text-xs text-ink-faint w-10 shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="flex-1">
          <div className="flex items-start justify-between gap-6">
            <h3 className="font-display text-2xl md:text-3xl tracking-tight group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <ArrowUpRight className="shrink-0 mt-1 text-ink-faint group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" size={22} />
          </div>
          <p className="mt-3 text-ink-soft max-w-xl">{project.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {(project.tech_stack || []).map((t) => (
              <span key={t} className="font-mono text-[11px] uppercase tracking-wide text-ink-soft bg-surface px-2.5 py-1 rounded-full">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
