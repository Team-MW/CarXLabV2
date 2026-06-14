import { v2 as cloudinary } from "cloudinary";

// Initialize Cloudinary with server env vars
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export default cloudinary;

/**
 * Uploads a buffer directly to Cloudinary using streams
 */
export function uploadBuffer(
  buffer: Buffer,
  folder: string,
  context: Record<string, string>
): Promise<any> {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        context,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );
    uploadStream.end(buffer);
  });
}

/**
 * Updates the context metadata of an existing resource on Cloudinary
 */
export function updateContext(
  publicId: string,
  context: Record<string, string>
): Promise<any> {
  // Convert object context to pipe-separated string e.g. "key1=val1|key2=val2"
  const contextString = Object.entries(context)
    .map(([key, val]) => `${key}=${encodeURIComponent(val)}`)
    .join("|");

  return cloudinary.uploader.add_context(contextString, [publicId]);
}

/**
 * Deletes multiple resources from Cloudinary
 */
export function deleteResources(publicIds: string[]): Promise<any> {
  return new Promise((resolve, reject) => {
    cloudinary.api.delete_resources(publicIds, {}, (error, result) => {
      if (error) {
        reject(error);
      } else {
        resolve(result);
      }
    });
  });
}
