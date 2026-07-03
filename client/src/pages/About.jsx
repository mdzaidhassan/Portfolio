import { useEffect, useState } from "react";
import Reveal from "../components/Reveal";
import { api } from "../lib/api";

const CATEGORY_LABEL = {
  language: "Languages",
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  ai: "AI / ML",
  tool: "Tooling",
  general: "Other"
};

export default function About() {
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState([]);

  useEffect(() => {
    Promise.all([api.get("/profile"), api.get("/skills"), api.get("/experience")])
      .then(([p, s, e]) => {
        setProfile(p);
        setSkills(s);
        setExperience(e);
      })
      .catch(() => {});
  }, []);

  const grouped = skills.reduce((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  return (
    <div className="pt-40 pb-28">
      <section className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-3">About</p>
          <h1 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl">
            Building software while I'm still learning how far it can go.
          </h1>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-[0.9fr_1.4fr] gap-12 items-start">
          <Reveal delay={0.05}>
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
              <img
                src={profile?.photo_url || "/profile.jpg"}
                alt="Md Zaid Hassan"
                className="w-full h-full object-cover"
              />
            </div>
            {profile?.location && (
              <p className="mt-4 font-mono text-xs text-ink-faint uppercase tracking-wide">{profile.location}</p>
            )}
          </Reveal>

          <Reveal delay={0.12}>
            <p className="text-lg md:text-xl leading-relaxed text-ink-soft">
              {profile?.bio ||
                "I'm a final-year Computer Science & Engineering student and full-stack developer working mainly in the PERN stack, with a growing focus on integrating AI into real products."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-6xl px-6 md:px-10 mt-28">
        <Reveal>
          <p className="eyebrow mb-3">Path so far</p>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-10">Experience & education</h2>
        </Reveal>
        <div>
          {experience.map((e, i) => (
            <Reveal key={e.id} delay={i * 0.04}>
              <div className="grid md:grid-cols-[140px_1fr] gap-2 md:gap-8 border-t border-line py-7 first:border-t-0">
                <p className="font-mono text-xs text-ink-faint uppercase tracking-wide pt-1">{e.period}</p>
                <div>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h3 className="font-display text-xl md:text-2xl tracking-tight">{e.role}</h3>
                    <span className="font-mono text-[11px] uppercase tracking-wide text-accent bg-accent-soft px-2 py-0.5 rounded-full">
                      {e.kind === "education" ? "Education" : "Work"}
                    </span>
                  </div>
                  <p className="text-ink-soft mt-1">{e.org}</p>
                  {e.description && <p className="text-ink-soft mt-2 max-w-2xl">{e.description}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-6 md:px-10 mt-28">
        <Reveal>
          <p className="eyebrow mb-3">Toolbox</p>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-10">Skills</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10">
          {Object.entries(grouped).map(([cat, list], i) => (
            <Reveal key={cat} delay={i * 0.05}>
              <p className="font-mono text-xs uppercase tracking-wide text-ink-faint mb-3">
                {CATEGORY_LABEL[cat] || cat}
              </p>
              <ul className="space-y-2">
                {list.map((s) => (
                  <li key={s.id} className="font-display text-lg">{s.name}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Achievements */}
      {profile?.achievements?.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 md:px-10 mt-28">
          <Reveal>
            <p className="eyebrow mb-3">Along the way</p>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight mb-10">Certifications & achievements</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-x-8">
            {profile.achievements.map((a, i) => (
              <Reveal key={i} delay={i * 0.03}>
                <div className="border-t border-line py-4 flex gap-4">
                  <span className="font-mono text-xs text-ink-faint pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-ink-soft">{a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
