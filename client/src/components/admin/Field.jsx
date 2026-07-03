export default function Field({ label, textarea, ...props }) {
  const Comp = textarea ? "textarea" : "input";
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">{label}</span>
      <Comp
        {...props}
        rows={textarea ? 4 : undefined}
        className="mt-1.5 w-full border border-line rounded-lg px-3 py-2.5 text-sm outline-none focus:border-accent bg-paper"
      />
    </label>
  );
}
