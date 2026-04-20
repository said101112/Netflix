import { Video } from '../models/video.model.js';
import { uploadToMinio, getPresignedStreamUrl } from '../services/storage.service.js';
import {
  videoUploadsTotal,
  uploadSizeBytes,
  videoStreamsTotal,
  activeStreams,
  streamBytesTotal,
} from '../config/metrics.config.js';

export const uploadVideo = async (req, res) => {
  try {
    if (!req.files || !req.files['videoFile'] || !req.files['thumbnailFile']) {
      return res.status(400).json({ success: false, message: 'Video and thumbnail files are required' });
    }
    
    const { title, description, category } = req.body;
    
    const videoFile = req.files['videoFile'][0];
    const thumbnailFile = req.files['thumbnailFile'][0];
    
    // Upload files to MinIO
    const objectKey = await uploadToMinio(videoFile.buffer, videoFile.originalname, videoFile.mimetype);
    const thumbnailKey = await uploadToMinio(thumbnailFile.buffer, `thumb_${thumbnailFile.originalname}`, thumbnailFile.mimetype);
    
    // Save metadata to MongoDB
    const newVideo = new Video({
      title: title || 'Untitled',
      description: description || 'No description',
      category: category || 'Movie',
      minioObjectKey: objectKey,
      thumbnailKey: thumbnailKey
    });
    
    await newVideo.save();

    // Track upload metrics
    videoUploadsTotal.inc({ status: 'success' });
    uploadSizeBytes.observe(videoFile.size);

    res.status(201).json({ success: true, message: 'Video uploaded successfully', video: newVideo });
  } catch (error) {
    videoUploadsTotal.inc({ status: 'failure' });
    console.error('Error uploading video:', error.message);
    res.status(500).json({ success: false, message: 'Internal server error uploading video' });
  }
};

export const getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, content: videos });
  } catch (error) {
    console.error('Error fetching videos:', error.message);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

import { minioClient } from '../services/storage.service.js';

export const streamVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ success: false, message: 'Video not found' });

    // Use our own Node backend to proxy the video to bypass MinIO Docker network signature issues
    const streamUrl = `/api/v1/videos/${video._id}/play`;
    res.status(200).json({ success: true, content: { ...video._doc, streamUrl } });
  } catch (error) {
    console.error('Error generating stream:', error.message);
    res.status(500).json({ success: false, message: 'Error generating stream' });
  }
};

export const playVideoData = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).send('Not found');

    const stat = await minioClient.statObject('videos', video.minioObjectKey);

    // Track stream metrics
    videoStreamsTotal.inc({ category: video.category || 'unknown', quality: 'default' });
    activeStreams.inc();

    // Provide video straight to browser directly from backend
    res.writeHead(200, {
      'Content-Type': 'video/mp4',
      'Content-Length': stat.size,
      'Accept-Ranges': 'bytes'
    });

    const stream = await minioClient.getObject('videos', video.minioObjectKey);

    // Track bytes streamed
    stream.on('data', (chunk) => {
      streamBytesTotal.inc({ category: video.category || 'unknown' }, chunk.length);
    });

    // Decrement active streams when done
    stream.on('end', () => activeStreams.dec());
    stream.on('error', () => activeStreams.dec());
    res.on('close', () => activeStreams.dec());

    stream.pipe(res);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error playing video');
  }
};

export const getThumbnailData = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video || !video.thumbnailKey) return res.status(404).send('Not found');

    const stat = await minioClient.statObject('videos', video.thumbnailKey);

    res.writeHead(200, {
      'Content-Type': stat.metaData['content-type'] || 'image/jpeg',
      'Content-Length': stat.size,
      'Cache-Control': 'public, max-age=31536000'
    });

    const stream = await minioClient.getObject('videos', video.thumbnailKey);
    stream.pipe(res);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error loading thumbnail');
  }
};

export const searchVideos = async (req, res) => {
  try {
    const { query } = req.params;
    const { type } = req.query; // 'movie' or 'tv'
    
    let filter = {
      title: { $regex: query, $options: 'i' }
    };
    
    if (type) {
      filter.category = type === 'movie' ? 'Movie' : 'TV';
    }

    const videos = await Video.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, content: videos });
  } catch (error) {
    console.error('Error searching videos:', error.message);
    res.status(500).json({ success: false, message: 'Internal server error searching videos' });
  }
};
