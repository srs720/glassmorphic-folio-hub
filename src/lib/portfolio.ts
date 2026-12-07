import { supabase } from "@/integrations/supabase/client";

export const BUCKET = "portfolio-assets";

export function getPublicUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (/\.(avif|gif|jpe?g|png|webp)$/i.test(path)) {
    const encodedPath = path.split("/").map(encodeURIComponent).join("/");
    return `/media/portfolio-assets/${encodedPath}`;
  }
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

export async function uploadFile(file: File, folder: string): Promise<string> {
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  return path;
}

export async function deleteFile(path: string | null | undefined) {
  if (!path) return;
  await supabase.storage.from(BUCKET).remove([path]);
}
