import { v2 as cloudinary } from 'cloudinary';
import { env } from '../config/env';

cloudinary.config({
  cloud_name: env.cloudinary.cloudName,
  api_key: env.cloudinary.apiKey,
  api_secret: env.cloudinary.apiSecret,
});

export class UploadService {
  async uploadImages(files: Express.Multer.File[]): Promise<string[]> {
    if (!env.cloudinary.cloudName) {
      return files.map(
        (_, i) =>
          `https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&sig=${Date.now()}-${i}`
      );
    }

    const uploads = files.map(
      (file) =>
        new Promise<string>((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: 'nestfinder/properties' },
            (err, result) => {
              if (err || !result) reject(err ?? new Error('Upload failed'));
              else resolve(result.secure_url);
            }
          );
          stream.end(file.buffer);
        })
    );

    return Promise.all(uploads);
  }
}

export const uploadService = new UploadService();
