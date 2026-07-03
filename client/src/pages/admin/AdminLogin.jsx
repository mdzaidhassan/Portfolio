import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      setError(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-paper">
      <form onSubmit={onSubmit} className="w-full max-w-sm">
        <div className="w-11 h-11 rounded-full bg-surface flex items-center justify-center mb-6">
          <Lock size={18} />
        </div>
        <h1 className="font-display text-3xl tracking-tight mb-1">Admin sign in</h1>
        <p className="text-ink-soft mb-8">Manage projects, services and messages.</p>

        <label className="font-mono text-xs uppercase tracking-wide text-ink-faint">Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 mb-5 w-full border-b border-line bg-transparent py-3 outline-none focus:border-accent"
        />

        <label className="font-mono text-xs uppercase tracking-wide text-ink-faint">Password</label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-2 mb-6 w-full border-b border-line bg-transparent py-3 outline-none focus:border-accent"
        />

        {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-ink text-paper py-3.5 rounded-full font-medium hover:bg-accent transition-colors disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
