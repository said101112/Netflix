import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Movie', 'TV'], default: 'Movie' },
  minioObjectKey: { type: String, required: true },
  thumbnailKey: { type: String, required: false },
}, { timestamps: true });

export const Video = mongoose.model("Video", videoSchema);
