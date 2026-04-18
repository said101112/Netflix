import { Video } from '../models/video.model.js';
import { uploadToMinio, getPresignedStreamUrl } from '../services/storage.service.js';

export const uploadVideo = async (req, res) => {
  try {
    const file = req.file;
    const { title, description, thumbnailUrl, category } = req.body;

    if (!file) return res.status(400).json({ success: false, message: 'Video file is required' });

    // 1. Upload to MinIO (S3)
    const minioObjectKey = await uploadToMinio(file.buffer, file.originalname, file.mimetype);

    // 2. Save metadata to MongoDB
    const newVideo = new Video({ title, description, thumbnailUrl, category, minioObjectKey });
    await newVideo.save();

    res.status(201).json({ success: true, message: 'Video uploaded successfully', video: newVideo });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Upload failed: ' + error.message });
  }
};

export const getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, content: videos });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching videos' });
  }
};

export const streamVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ success: false, message: 'Video not found' });

    // Generate secure streaming URL 
    const streamUrl = await getPresignedStreamUrl(video.minioObjectKey);

    res.status(200).json({ 
      success: true, 
      content: { ...video._doc, streamUrl } 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error generating stream' });
  }
};
