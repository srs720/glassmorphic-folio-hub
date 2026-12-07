import { createFileRoute } from "@tanstack/react-router";

const imageTypes: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

function safeImagePath(value: string | undefined): { path: string; type: string } | null {
  if (!value || value.length > 1024) return null;
  const segments = value.split("/");
  if (segments.length > 10) return null;

  const decoded: string[] = [];
  for (const segment of segments) {
    let part: string;
    try {
      part = decodeURIComponent(segment);
    } catch {
      return null;
    }
    if (!part || part === "." || part === ".." || /[\\/\u0000-\u001f\u007f]/.test(part)) return null;
    decoded.push(part);
  }

  const path = decoded.join("/");
  const extension = path.split(".").pop()?.toLowerCase();
  const type = extension ? imageTypes[extension] : undefined;
  return type ? { path, type } : null;
}

export const Route = createFileRoute("/media/portfolio-assets/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const asset = safeImagePath(params._splat);
        if (!asset) return new Response("Not found", { status: 404 });

        const url = process.env["SUPABASE_URL"];
        const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
        if (!url || !key) return new Response("Image service unavailable", { status: 503 });

        try {
          const { createClient } = await import("@supabase/supabase-js");
          const client = createClient(url, key, {
            auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
            global: {
              fetch: (input: RequestInfo | URL, init?: RequestInit) => {
                const headers = new Headers(init?.headers);
                if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
                  headers.delete("Authorization");
                }
                headers.set("apikey", key);
                return fetch(input, { ...init, headers });
              },
            },
          });

          const { data, error } = await client.storage.from("portfolio-assets").download(asset.path);
          if (error || !data) {
            console.error("Portfolio image proxy could not retrieve an asset", {
              statusCode: error?.statusCode ?? null,
              message: error?.message ?? "No image data returned",
            });
            const status = error?.statusCode === "404" || error?.statusCode === "400" ? 404 : 502;
            return new Response("Image unavailable", { status });
          }

          return new Response(data, {
            headers: {
              "Content-Type": asset.type,
              "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
              "Content-Security-Policy": "default-src 'none'; sandbox",
              "X-Content-Type-Options": "nosniff",
            },
          });
        } catch (error) {
          console.error("Portfolio image proxy request failed", error);
          return new Response("Image unavailable", { status: 502 });
        }
      },
    },
  },
});