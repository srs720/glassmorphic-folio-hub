import { defineTool } from "@lovable.dev/mcp-js";
import { errorResult, jsonResult, supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_certificates",
  title: "List certificates",
  description: "List the public certificates and achievements, with issuer and issue date, bilingual.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (_args, ctx) => {
    if (!ctx.isAuthenticated()) return errorResult("Sign in is required.");
    const { data, error } = await supabaseForUser(ctx)
      .from("certificates")
      .select("title, title_bn, issuer, issuer_bn, description, description_bn, issued_on")
      .order("sort_order");
    if (error) return errorResult(error.message);
    return jsonResult(data ?? []);
  },
});
