import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { oauthReturnPath } from "@/lib/oauth-return-path";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) =>
    typeof search["next"] === "string" ? { next: oauthReturnPath(search["next"]) } : {},
  head: () => ({
    meta: [
      { title: "Admin Sign In | Shoibur Rahman" },
      { name: "description", content: "Private administrator sign-in for Shoibur Rahman's portfolio." },
      { property: "og:title", content: "Admin Sign In | Shoibur Rahman" },
      { property: "og:description", content: "Administrator access to Shoibur Rahman's portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const next = Route.useSearch().next ?? "";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) window.location.assign(next || "/admin");
    });
  }, [next]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return toast.error("Invalid credentials");
    toast.success("Welcome back");
    window.location.assign(next || "/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-4 text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← back to site</Link>
        </div>
        <div className="glass-strong p-8">
          <h1 className="text-2xl font-bold tracking-tight">Admin sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Private area. Access is limited to the site owner.
          </p>
          <form onSubmit={onSubmit} className="mt-6 grid gap-3">
            <input
              className="glass-input px-4 py-2.5 text-sm"
              type="email" placeholder="Email" value={email} autoComplete="username"
              onChange={(e) => setEmail(e.target.value)} required
            />
            <input
              className="glass-input px-4 py-2.5 text-sm"
              type="password" placeholder="Password" value={password} autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)} required
            />
            <button disabled={loading} className="btn-primary mt-2" type="submit">
              {loading ? "…" : "Sign in"}
            </button>
            <Link
              to="/forgot-password"
              search={next ? { next } : {}}
              className="text-center text-sm text-muted-foreground hover:text-foreground"
            >
              Forgot password?
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
