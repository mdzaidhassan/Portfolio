import { useEffect, useState } from "react";
import { LogOut, Plus, Trash2, Pencil, Mail } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../lib/api";
import ProjectForm from "../../components/admin/ProjectForm";
import ServiceForm from "../../components/admin/ServiceForm";
import Field from "../../components/admin/Field";

const TABS = ["Messages", "Projects", "Services", "Profile"];

export default function AdminDashboard() {
  const { token, email, logout } = useAuth();
  const [tab, setTab] = useState("Messages");

  return (
    <div className="min-h-screen bg-paper pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="eyebrow mb-1">Admin</p>
            <h1 className="font-display text-3xl tracking-tight">Content dashboard</h1>
            <p className="text-ink-soft text-sm mt-1">Signed in as {email}</p>
          </div>
          <button onClick={logout} className="inline-flex items-center gap-2 text-sm font-medium border border-line px-4 py-2.5 rounded-full hover:bg-surface">
            <LogOut size={15} /> Sign out
          </button>
        </div>

        <div className="flex gap-2 border-b border-line mb-10">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
                tab === t ? "border-accent text-accent" : "border-transparent text-ink-soft hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Messages" && <MessagesTab token={token} />}
        {tab === "Projects" && <ProjectsTab token={token} />}
        {tab === "Services" && <ServicesTab token={token} />}
        {tab === "Profile" && <ProfileTab token={token} />}
      </div>
    </div>
  );
}

function MessagesTab({ token }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    api.get("/messages", token).then(setMessages).catch(() => {});
  }, [token]);

  const markRead = async (id) => {
    await api.patch(`/messages/${id}/read`, {}, token);
    setMessages((m) => m.map((msg) => (msg.id === id ? { ...msg, read: true } : msg)));
  };

  if (messages.length === 0) return <EmptyState icon={Mail} text="No messages yet." />;

  return (
    <div>
      {messages.map((m) => (
        <div key={m.id} className={`border-t border-line py-6 first:border-t-0 ${m.read ? "" : "bg-accent-soft/40 -mx-4 px-4 rounded-xl"}`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-lg">{m.subject || "No subject"}</p>
              <p className="text-sm text-ink-soft mt-1">{m.name} · {m.email}</p>
              <p className="text-ink-soft mt-3 max-w-2xl whitespace-pre-wrap">{m.message}</p>
              <p className="font-mono text-xs text-ink-faint mt-3">{new Date(m.created_at).toLocaleString()}</p>
            </div>
            {!m.read && (
              <button onClick={() => markRead(m.id)} className="text-xs font-medium text-accent whitespace-nowrap">
                Mark read
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectsTab({ token }) {
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(undefined); // undefined = closed, null = new, object = editing
  const [saving, setSaving] = useState(false);

  const load = () => api.get("/projects").then(setProjects);
  useEffect(() => { load(); }, []);

  const save = async (data) => {
    setSaving(true);
    try {
      if (editing?.id) await api.put(`/projects/${editing.id}`, data, token);
      else await api.post("/projects", data, token);
      setEditing(undefined);
      await load();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this project?")) return;
    await api.del(`/projects/${id}`, token);
    load();
  };

  return (
    <div>
      {editing !== undefined ? (
        <ProjectForm initial={editing} saving={saving} onSubmit={save} onCancel={() => setEditing(undefined)} />
      ) : (
        <button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 text-sm font-medium bg-ink text-paper px-4 py-2.5 rounded-full mb-8 hover:bg-accent">
          <Plus size={15} /> New project
        </button>
      )}

      {projects.map((p) => (
        <div key={p.id} className="border-t border-line py-5 flex items-center justify-between gap-4 first:border-t-0">
          <div>
            <p className="font-display text-lg">{p.title}</p>
            <p className="text-sm text-ink-soft">/{p.slug} {p.featured && "· featured"}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button onClick={() => setEditing(p)} className="p-2 hover:text-accent"><Pencil size={16} /></button>
            <button onClick={() => remove(p.id)} className="p-2 hover:text-red-600"><Trash2 size={16} /></button>
          </div>
        </div>
      ))}
      {projects.length === 0 && <EmptyState text="No projects yet." />}
    </div>
  );
}

function ServicesTab({ token }) {
  const [services, setServices] = useState([]);
  const [editing, setEditing] = useState(undefined);
  const [saving, setSaving] = useState(false);

  const load = () => api.get("/services").then(setServices);
  useEffect(() => { load(); }, []);

  const save = async (data) => {
    setSaving(true);
    try {
      if (editing?.id) await api.put(`/services/${editing.id}`, data, token);
      else await api.post("/services", data, token);
      setEditing(undefined);
      await load();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this service?")) return;
    await api.del(`/services/${id}`, token);
    load();
  };

  return (
    <div>
      {editing !== undefined ? (
        <ServiceForm initial={editing} saving={saving} onSubmit={save} onCancel={() => setEditing(undefined)} />
      ) : (
        <button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 text-sm font-medium bg-ink text-paper px-4 py-2.5 rounded-full mb-8 hover:bg-accent">
          <Plus size={15} /> New service
        </button>
      )}

      {services.map((s) => (
        <div key={s.id} className="border-t border-line py-5 flex items-center justify-between gap-4 first:border-t-0">
          <p className="font-display text-lg">{s.title}</p>
          <div className="flex gap-2 shrink-0">
            <button onClick={() => setEditing(s)} className="p-2 hover:text-accent"><Pencil size={16} /></button>
            <button onClick={() => remove(s.id)} className="p-2 hover:text-red-600"><Trash2 size={16} /></button>
          </div>
        </div>
      ))}
      {services.length === 0 && <EmptyState text="No services yet." />}
    </div>
  );
}

function ProfileTab({ token }) {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get("/profile").then((p) => setForm({ ...p, achievements: (p.achievements || []).join("\n") }));
  }, []);

  if (!form) return <p className="text-ink-soft">Loading…</p>;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await api.put("/profile", { ...form, achievements: form.achievements.split("\n").map((a) => a.trim()).filter(Boolean) }, token);
      setSaved(true);
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4 max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Name" value={form.name} onChange={set("name")} />
        <Field label="Title" value={form.title} onChange={set("title")} />
      </div>
      <Field label="Tagline" value={form.tagline} onChange={set("tagline")} />
      <Field label="Bio" textarea value={form.bio} onChange={set("bio")} />
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Location" value={form.location} onChange={set("location")} />
        <Field label="Email" value={form.email} onChange={set("email")} />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="GitHub URL" value={form.github_url} onChange={set("github_url")} />
        <Field label="LinkedIn URL" value={form.linkedin_url} onChange={set("linkedin_url")} />
      </div>
      <Field label="Achievements (one per line)" textarea rows={6} value={form.achievements} onChange={set("achievements")} />
      <div className="flex items-center gap-4 pt-2">
        <button disabled={saving} type="submit" className="bg-ink text-paper px-5 py-2.5 rounded-full text-sm font-medium hover:bg-accent disabled:opacity-60">
          {saving ? "Saving…" : "Save profile"}
        </button>
        {saved && <span className="text-sm text-accent">Saved.</span>}
      </div>
    </form>
  );
}

function EmptyState({ text }) {
  return <p className="text-ink-soft py-10">{text}</p>;
}
