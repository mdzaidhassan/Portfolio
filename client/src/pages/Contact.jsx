import { useEffect, useState } from "react";
import { Mail, MapPin, Github, Linkedin, Download } from "lucide-react";
import Reveal from "../components/Reveal";
import ContactForm from "../components/ContactForm";
import { api } from "../lib/api";

export default function Contact() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get("/profile").then(setProfile).catch(() => {});
  }, []);

  return (
    <div className="pt-40 pb-28">
      <section className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-3">Contact</p>
          <h1 className="font-display text-4xl md:text-6xl tracking-tight max-w-2xl">
            Tell me about what you're building.
          </h1>
          <p className="mt-6 text-lg text-ink-soft max-w-xl">
            Whether it's a full product, an API, or just a second pair of eyes on an
            architecture decision — I read every message myself.
          </p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-[1fr_1.3fr] gap-16">
          <Reveal delay={0.05}>
            <div className="space-y-8">
              <div>
                <p className="eyebrow mb-2">Email</p>
                <a href={`mailto:${profile?.email || "mdzaidhassan2020@gmail.com"}`} className="inline-flex items-center gap-2 font-display text-xl hover:text-accent">
                  <Mail size={18} /> {profile?.email || "mdzaidhassan2020@gmail.com"}
                </a>
              </div>
              <div>
                <p className="eyebrow mb-2">Location</p>
                <p className="inline-flex items-center gap-2 font-display text-xl">
                  <MapPin size={18} /> {profile?.location || "Haldia, West Bengal, India"}
                </p>
              </div>
              <div>
                <p className="eyebrow mb-2">Elsewhere</p>
                <div className="flex flex-col gap-2">
                  <a href="https://github.com/mdzaidhassan" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-display text-xl hover:text-accent">
                    <Github size={18} /> GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/md-zaid-hassan-b9267228a/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-display text-xl hover:text-accent">
                    <Linkedin size={18} /> LinkedIn
                  </a>
                </div>
              </div>
              {profile?.resume_url && (
                <a
                  href={profile.resume_url}
                  download
                  className="inline-flex items-center gap-2 border border-ink px-5 py-3 rounded-full text-sm font-medium hover:bg-ink hover:text-paper transition-colors"
                >
                  <Download size={16} /> Download résumé
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
