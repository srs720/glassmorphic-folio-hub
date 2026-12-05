import { defineTool } from "@lovable.dev/mcp-js";
import { errorResult, jsonResult, supabaseForUser } from "../supabase";

export default defineTool({
  name: "get_profile",
  title: "Get profile",
  description:
    "Get Shoibur Rahman's public profile: name, tagline, bio and location in English and Bengali, plus public contact and social links.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_args, ctx) => {
    if (!ctx.isAuthenticated()) return errorResult("Sign in is required.");
    const { data, error } = await supabaseForUser(ctx).rpc("get_public_site_settings");
    if (error) return errorResult(error.message);
    if (!data) return errorResult("No profile has been published yet.");
    if (typeof data !== "object" || Array.isArray(data)) return errorResult("The profile is unavailable.");
    const profile = data as Record<string, unknown>;
    return jsonResult({
      name: profile["name"],
      name_bn: profile["name_bn"],
      tagline: profile["tagline"],
      tagline_bn: profile["tagline_bn"],
      bio: profile["bio"],
      bio_bn: profile["bio_bn"],
      location: profile["location"],
      contact_email: profile["contact_email"],
      phone: profile["phone"],
      facebook_url: profile["facebook_url"],
      youtube_url: profile["youtube_url"],
      linkedin_url: profile["linkedin_url"],
      github_url: profile["github_url"],
    });
  },
});
