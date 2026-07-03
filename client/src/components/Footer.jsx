import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line mt-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl">Md Zaid Hassan</p>
          <p className="mt-3 text-ink-soft max-w-xs">
            Full-stack developer building on the PERN stack, with AI woven in where it earns its place.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-4">Site</p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-accent">About</Link></li>
            <li><Link to="/services" className="hover:text-accent">Services</Link></li>
            <li><Link to="/work" className="hover:text-accent">Work</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="https://github.com/mdzaidhassan" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                <Github size={15} /> GitHub <ArrowUpRight size={12} />
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/md-zaid-hassan-b9267228a/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                <Linkedin size={15} /> LinkedIn <ArrowUpRight size={12} />
              </a>
            </li>
            <li>
              <a href="mailto:mdzaidhassan2020@gmail.com" className="inline-flex items-center gap-1.5 hover:text-accent">
                <Mail size={15} /> Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-6 flex flex-col sm:flex-row gap-2 justify-between text-xs text-ink-faint font-mono">
          <span>© {year} Md Zaid Hassan. Built with the PERN stack.</span>
          <span>Haldia, West Bengal, India</span>
        </div>
      </div>
    </footer>
  );
}
