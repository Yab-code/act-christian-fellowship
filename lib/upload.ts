import { supabase } from "./supabase";

/**
 * Converts a local File to a base64 Data URL
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}

/**
 * Compresses and resizes an image client-side to be lightweight (~40-80KB)
 * so it works reliably even if storage bucket is offline or unconfigured.
 */
export async function compressImage(
  file: File,
  maxWidth = 1200,
  maxHeight = 900,
  quality = 0.75
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          if (width / height > maxWidth / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(event.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        // Use JPEG for superior compression ratio
        const mime = file.type === "image/png" ? "image/jpeg" : (file.type || "image/jpeg");
        const dataUrl = canvas.toDataURL(mime, quality);
        resolve(dataUrl);
      };
      img.onerror = () => resolve(event.target?.result as string);
    };
    reader.onerror = (err) => reject(err);
  });
}

/**
 * Uploads a local file:
 * - Tries Supabase Storage bucket ('uploads').
 * - If storage bucket is not available or errors, smoothly falls back to high-efficiency client-side compressed Data URL.
 */
export async function uploadLocalPhoto(file: File, folder = "gallery"): Promise<string> {
  try {
    if (typeof window !== "undefined" && supabase) {
      const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
      const storagePath = `${folder}/${Date.now()}_${sanitizedName}`;

      const { data, error } = await supabase.storage
        .from("uploads")
        .upload(storagePath, file, {
          contentType: file.type,
          upsert: true,
        });

      if (!error && data) {
        const { data: publicUrlData } = supabase.storage
          .from("uploads")
          .getPublicUrl(storagePath);

        if (publicUrlData?.publicUrl) {
          return publicUrlData.publicUrl;
        }
      }
    }
  } catch (storageErr) {
    console.warn("Supabase Storage upload fallback to compressed photo:", storageErr);
  }

  // Fallback: High-efficiency client-side compressed Data URL
  return await compressImage(file, 1200, 900, 0.75);
}
