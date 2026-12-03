/**
 * Supabase Storage service — image upload.
 *
 * PRE-REQUISITE:
 * Create a PUBLIC bucket named "images" in your Supabase dashboard:
 *   Storage → New bucket → Name: "images" → Public: ON
 */

import { supabase } from "@/lib/supabase";

const BUCKET = "images";

/**
 * Upload an image file to Supabase Storage and return its public URL.
 * @param file  File object from input or drop event
 * @param folder  Sub-folder within the bucket (default: "uploads")
 */
export async function uploadImage(
  file: File,
  folder = "uploads",
): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const path = `${folder}/${safeName}`;

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, file, { cacheControl: "3600", upsert: false });

  if (error) {
    if (
      error.message?.toLowerCase().includes("bucket") ||
      error.message?.toLowerCase().includes("not found")
    ) {
      throw new Error(
        'Bucket "images" não encontrado. Crie-o no Supabase Dashboard:\n' +
          "Storage → New bucket → Name: images → Public: ON",
      );
    }
    throw new Error(error.message);
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(path);

  return publicUrl;
}
