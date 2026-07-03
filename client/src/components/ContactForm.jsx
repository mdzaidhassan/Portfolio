import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { api } from "../lib/api";

const initial = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await api.post("/messages", form);
      setStatus("sent");
      setForm(initial);
    } catch (err) {
      setStatus("error");
      setError(err.message || "Couldn't send that. Please try again.");
    }
  };

  if (status === "sent") {
    return (
      <div className="border border-line rounded-2xl p-10 text-center">
        <div className="w-12 h-12 rounded-full bg-accent-soft text-accent flex items-center justify-center mx-auto mb-5">
          <Check size={22} />
        </div>
        <p className="font-display text-2xl mb-2">Message sent.</p>
        <p className="text-ink-soft mb-6">Thanks for reaching out — I'll get back to you soon.</p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm font-medium text-accent hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="font-mono text-xs uppercase tracking-wide text-ink-faint">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            maxLength={120}
            value={form.name}
            onChange={onChange}
            className="mt-2 w-full border-b border-line bg-transparent py-3 outline-none focus:border-accent transition-colors"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="font-mono text-xs uppercase tracking-wide text-ink-faint">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={onChange}
            className="mt-2 w-full border-b border-line bg-transparent py-3 outline-none focus:border-accent transition-colors"
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="font-mono text-xs uppercase tracking-wide text-ink-faint">
          Subject <span className="text-ink-faint normal-case">(optional)</span>
        </label>
        <input
          id="subject"
          name="subject"
          maxLength={200}
          value={form.subject}
          onChange={onChange}
          className="mt-2 w-full border-b border-line bg-transparent py-3 outline-none focus:border-accent transition-colors"
          placeholder="What's this about?"
        />
      </div>

      <div>
        <label htmlFor="message" className="font-mono text-xs uppercase tracking-wide text-ink-faint">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          value={form.message}
          onChange={onChange}
          className="mt-2 w-full border-b border-line bg-transparent py-3 outline-none focus:border-accent transition-colors resize-none"
          placeholder="Tell me a bit about what you're building…"
        />
      </div>

      {status === "error" && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 bg-ink text-paper px-7 py-4 rounded-full font-medium hover:bg-accent transition-colors disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        {status !== "sending" && <ArrowRight size={16} />}
      </button>
    </form>
  );
}
