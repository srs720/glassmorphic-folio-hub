import { createFileRoute, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

type OAuthClient = {
  name?: string | null;
  redirect_uri?: string | null;
  redirect_uris?: string[] | null;
};

type OAuthAuthorizationDetails = {
  client?: OAuthClient | null;
  redirect_uri?: string | null;
  redirect_url?: string | null;
  redirect_to?: string | null;
  scope?: string | string[] | null;
  scopes?: string | string[] | null;
  requested_scopes?: string | string[] | null;
};

type OAuthRedirectResult = { redirect_url?: string | null; redirect_to?: string | null };

type OAuthAuthorizationApi = {
  getAuthorizationDetails: (id: string) => Promise<{
    data: OAuthAuthorizationDetails | null;
    error: { message: string } | null;
  }>;
  approveAuthorization: (id: string) => Promise<{
    data: OAuthRedirectResult | null;
    error: { message: string } | null;
  }>;
  denyAuthorization: (id: string) => Promise<{
    data: OAuthRedirectResult | null;
    error: { message: string } | null;
  }>;
};

function oauthApi(): OAuthAuthorizationApi {
  return (supabase.auth as unknown as { oauth: OAuthAuthorizationApi }).oauth;
}

function scopeList(value: OAuthAuthorizationDetails["scope"]): string[] {
  if (Array.isArray(value)) return value.filter((scope) => typeof scope === "string" && scope.length > 0);
  return typeof value === "string" ? value.split(/\s+/).filter(Boolean) : [];
}

export const Route = createFileRoute("/.lovable/oauth/consent")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Connect an app | Aura Portfolio" },
      { name: "description", content: "Review an app's requested access to Aura Portfolio." },
      { property: "og:title", content: "Connect an app | Aura Portfolio" },
      { property: "og:description", content: "Review an app's requested access to Aura Portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>) => ({
    authorization_id: typeof search["authorization_id"] === "string" ? search["authorization_id"] : "",
  }),
  beforeLoad: async ({ search, location }) => {
    if (!search.authorization_id) throw new Error("This authorization request is missing or invalid.");
    const { data, error } = await supabase.auth.getSession();
    if (error) throw new Error("The sign-in session could not be checked.");
    if (!data.session) {
      throw redirect({
        to: "/auth",
        search: { next: location.pathname + location.searchStr },
      });
    }
  },
  loader: async ({ location }) => {
    const authorizationId = new URLSearchParams(location.searchStr).get("authorization_id") ?? "";
    if (!authorizationId) throw new Error("This authorization request is missing or invalid.");
    const { data, error } = await oauthApi().getAuthorizationDetails(authorizationId);
    if (error || !data) throw new Error("This authorization request is unavailable or has expired.");
    const immediate = data.redirect_url ?? data.redirect_to;
    if (immediate && !data.client) throw redirect({ href: immediate });
    return data;
  },
  component: ConsentPage,
  errorComponent: () => (
    <main className="flex min-h-screen items-center justify-center px-4">
      <section className="glass-strong w-full max-w-xl p-8">
        <h1 className="font-display text-2xl">Unable to load this request</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This connection request may have expired. Return to your assistant and try again.
        </p>
      </section>
    </main>
  ),
});

function ConsentPage() {
  const details = Route.useLoaderData();
  const { authorization_id } = Route.useSearch();
  const [accountEmail, setAccountEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const clientName = details.client?.name || "This app";
  const requestedScopes = scopeList(details.requested_scopes ?? details.scopes ?? details.scope);
  const redirectUri = details.redirect_uri ?? details.client?.redirect_uri ?? details.client?.redirect_uris?.[0];

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active) setAccountEmail(data.user?.email ?? "Signed-in account");
    });
    return () => { active = false; };
  }, []);

  async function decide(approve: boolean) {
    setBusy(true);
    setError("");
    try {
      const result = approve
        ? await oauthApi().approveAuthorization(authorization_id)
        : await oauthApi().denyAuthorization(authorization_id);
      if (result.error) {
        setError(approve ? "Approval could not be completed. Try again." : "The request could not be declined. Try again.");
        setBusy(false);
        return;
      }
      const destination = result.data?.redirect_url ?? result.data?.redirect_to;
      if (!destination) {
        setError("The connection could not be completed. Return to your assistant and try again.");
        setBusy(false);
        return;
      }
      window.location.assign(destination);
    } catch {
      setError("The connection could not be completed. Return to your assistant and try again.");
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="glass-strong grid w-full max-w-xl gap-6 p-6 md:p-8">
        <div>
          <p className="label-mono">Aura Portfolio</p>
          <h1 className="mt-2 font-display text-3xl">Connect {clientName} to Aura Portfolio</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {clientName} will be able to call this app’s enabled tools while you are signed in.
          </p>
        </div>

        <div className="grid gap-2 border-y border-border py-4 text-sm">
          <p><span className="text-muted-foreground">Signed in as</span> <strong>{accountEmail || "Checking account…"}</strong></p>
          {redirectUri && (
            <p className="break-all"><span className="text-muted-foreground">Return address</span> {redirectUri}</p>
          )}
        </div>

        <div>
          <h2 className="font-semibold">Requested account details</h2>
          <ul className="mt-2 grid gap-2 text-sm text-muted-foreground">
            {(requestedScopes.length ? requestedScopes : ["profile", "email"]).map((scope) => (
              <li key={scope}>
                {scope === "openid" ? "Verify your sign-in" : scope === "profile" ? "Share basic profile details" : scope === "email" ? "Share your email address" : `Additional permission requested: ${scope}`}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded border border-border p-4">
          <h2 className="font-semibold">Read-only portfolio tools</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Profile, education, certificates, published articles, and selected public diary entries.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            This connection does not bypass this app’s permissions or database access rules.
          </p>
        </div>

        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" className="btn-ghost" disabled={busy} onClick={() => decide(false)}>
            {busy ? "Working…" : "Cancel connection"}
          </button>
          <button type="button" className="btn-primary" disabled={busy} onClick={() => decide(true)}>
            {busy ? "Working…" : "Approve"}
          </button>
        </div>
      </section>
    </main>
  );
}