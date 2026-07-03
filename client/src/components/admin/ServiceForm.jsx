import { useState } from "react";
import Field from "./Field";

const empty = { title: "", description: "", icon: "code", sort_order: 0 };

export default function ServiceForm({ initial, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState(initial ? { ...empty, ...initial } : empty);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, sort_order: Number(form.sort_order) || 0 });
  };

  return (
    <form onSubmit={submit} className="space-y-4 bg-surface rounded-2xl p-6 border border-line">
      <Field label="Title" required value={form.title} onChange={set("title")} />
      <Field label="Description" textarea required value={form.description} onChange={set("description")} />
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Icon (lucide-react name)" value={form.icon} onChange={set("icon")} />
        <Field label="Sort order" type="number" value={form.sort_order} onChange={set("sort_order")} />
      </div>
      <div className="flex gap-3 pt-2">
        <button disabled={saving} type="submit" className="bg-ink text-paper px-5 py-2.5 rounded-full text-sm font-medium hover:bg-accent transition-colors disabled:opacity-60">
          {saving ? "Saving…" : "Save service"}
        </button>
        <button type="button" onClick={onCancel} className="px-5 py-2.5 rounded-full text-sm font-medium border border-line hover:bg-paper">
          Cancel
        </button>
      </div>
    </form>
  );
}
