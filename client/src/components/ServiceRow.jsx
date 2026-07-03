import { useState } from "react";
import { Plus } from "lucide-react";

export default function ServiceRow({ service, index }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      className="w-full text-left border-t border-line py-7 first:border-t-0 group"
    >
      <div className="flex items-center gap-6">
        <span className="font-mono text-xs text-ink-faint w-10 shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="flex-1 font-display text-xl md:text-2xl tracking-tight group-hover:text-accent transition-colors">
          {service.title}
        </h3>
        <Plus
          size={20}
          className={`shrink-0 text-ink-faint transition-transform duration-300 ${open ? "rotate-45 text-accent" : ""}`}
        />
      </div>
      <div
        className={`grid transition-all duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden pl-16 pr-8">
          <p className="text-ink-soft max-w-2xl pb-1">{service.description}</p>
        </div>
      </div>
    </button>
  );
}
