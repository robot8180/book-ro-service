import { useState } from "react";
import { supabase } from "@/lib/supabase";
import AdminAvatar from "./AdminAvatar";

const inputClass =
  "mt-2 w-full h-11 rounded-lg border border-border px-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/30";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [typing, setTyping] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError("Invalid email or password.");
    setLoading(false);
  }

  return (
    <section className="container flex min-h-[70vh] items-center justify-center py-12">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <AdminAvatar eyesClosed={typing} />
        <h1 className="mt-4 text-center text-2xl font-extrabold">Admin Login</h1>
        <p className="mt-1 text-center text-sm font-medium text-[#99A1B7]">Hello, Welcome Back!</p>
        <label className="mt-6 block text-sm font-semibold">
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setTyping(true)}
            onBlur={() => setTyping(false)}
            className={inputClass}
          />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Password
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setTyping(true)}
              onBlur={() => setTyping(false)}
              className={`${inputClass} pr-16`}
            />
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-2 mt-2 px-2 text-xs font-semibold text-primary"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </label>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-primary py-3 font-bold text-white disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </section>
  );
}
