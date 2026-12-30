import cloudinary from "../config/cloudinary.js";

export async function uploadImage(req, res, next) {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "Choose an image to upload." });
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
      return res.status(503).json({ success: false, message: "Image storage is not configured yet." });
    }
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "findit/items", resource_type: "image", transformation: [{ width: 1400, height: 1400, crop: "limit" }] },
        (error, uploaded) => error ? reject(error) : resolve(uploaded)
      );
      stream.end(req.file.buffer);
    });
    res.status(201).json({ success: true, image: { url: result.secure_url, publicId: result.public_id } });
  } catch (error) { next(error); }
}
