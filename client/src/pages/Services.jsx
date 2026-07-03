import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../components/Reveal";
import ServiceRow from "../components/ServiceRow";
import { api } from "../lib/api";

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get("/services").then(setServices).catch(() => {});
  }, []);

  return (
    <div className="pt-40 pb-28">
      <section className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-3">Services</p>
          <h1 className="font-display text-4xl md:text-6xl tracking-tight max-w-2xl">
            What I can build with you.
          </h1>
          <p className="mt-6 text-lg text-ink-soft max-w-xl">
            Ten things I actually do, end to end — from a Postgres schema to a deployed,
            AI-aware interface. Tap any of them for detail.
          </p>
        </Reveal>

        <div className="mt-16">
          {services.map((s, i) => (
            <ServiceRow key={s.id} service={s} index={i} />
          ))}
          {services.length === 0 && <p className="text-ink-soft py-10">Loading services…</p>}
        </div>

        <Reveal className="mt-20 border-t border-line pt-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <h2 className="font-display text-3xl md:text-4xl tracking-tight max-w-lg">
            Not sure which of these fits your project? Tell me what you're building.
          </h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-ink text-paper px-7 py-4 rounded-full font-medium hover:bg-accent transition-colors whitespace-nowrap"
          >
            Start a conversation <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
