import { useState } from "react";
import Field from "./Field";

const empty = {
  slug: "", title: "", summary: "", description: "", problem: "", approach: "", impact: "",
  tech_stack: "", timeframe: "", status: "shipped", repo_url: "", live_url: "", featured: false, sort_order: 0
};

export default function ProjectForm({ initial, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(() =>
    initial
      ? { ...empty, ...initial, tech_stack: (initial.tech_stack || []).join(", ") }
      : empty
  );

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      sort_order: Number(form.sort_order) || 0,
      tech_stack: form.tech_stack.split(",").map((t) => t.trim()).filter(Boolean)
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4 bg-surface rounded-2xl p-6 border border-line">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Title" required value={form.title} onChange={set("title")} />
        <Field label="Slug (url-safe)" required pattern="[a-z0-9-]+" value={form.slug} onChange={set("slug")} />
      </div>
      <Field label="Summary (one line)" required value={form.summary} onChange={set("summary")} />
      <Field label="Description" textarea required value={form.description} onChange={set("description")} />
      <div className="grid sm:grid-cols-3 gap-4">
        <Field label="Problem" textarea value={form.problem} onChange={set("problem")} />
        <Field label="Approach" textarea value={form.approach} onChange={set("approach")} />
        <Field label="Impact" textarea value={form.impact} onChange={set("impact")} />
      </div>
      <Field label="Tech stack (comma separated)" value={form.tech_stack} onChange={set("tech_stack")} />
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Timeframe" value={form.timeframe} onChange={set("timeframe")} />
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">Status</span>
          <select value={form.status} onChange={set("status")} className="mt-1.5 w-full border border-line rounded-lg px-3 py-2.5 text-sm bg-paper">
            <option value="shipped">Shipped</option>
            <option value="ongoing">Ongoing</option>
          </select>
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Repo URL" value={form.repo_url} onChange={set("repo_url")} />
        <Field label="Live URL" value={form.live_url} onChange={set("live_url")} />
      </div>
      <div className="flex items-center gap-6">
        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.featured} onChange={set("featured")} /> Featured on homepage
        </label>
        <Field label="Sort order" type="number" value={form.sort_order} onChange={set("sort_order")} />
      </div>
      <div className="flex gap-3 pt-2">
        <button disabled={saving} type="submit" className="bg-ink text-paper px-5 py-2.5 rounded-full text-sm font-medium hover:bg-accent transition-colors disabled:opacity-60">
          {saving ? "Saving…" : "Save project"}
        </button>
        <button type="button" onClick={onCancel} className="px-5 py-2.5 rounded-full text-sm font-medium border border-line hover:bg-paper">
          Cancel
        </button>
      </div>
    </form>
  );
}
