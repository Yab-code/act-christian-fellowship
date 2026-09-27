import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "./firebase";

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
 * so it works 100% free with Firestore without requiring a paid Firebase Storage plan.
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
 * - If Firebase Storage is available, uploads to storage bucket.
 * - If on Free Tier (No Storage Bucket), automatically compresses the image client-side to Base64 data URL so it stores directly in Firestore for 100% free.
 */
export async function uploadLocalPhoto(file: File, folder = "gallery"): Promise<string> {
  // Try Firebase Storage if initialized
  try {
    if (typeof window !== "undefined" && storage) {
      const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
      const storagePath = `uploads/${folder}/${Date.now()}_${sanitizedName}`;
      const storageRef = ref(storage, storagePath);
      
      const snapshot = await uploadBytes(storageRef, file, {
        contentType: file.type,
      });
      const downloadUrl = await getDownloadURL(snapshot.ref);
      return downloadUrl;
    }
  } catch {
    // Silently fall through to Free Tier local image compression
  }

  // Free Tier fallback: High-efficiency client-side compressed Data URL
  return await compressImage(file, 1200, 900, 0.75);
}
