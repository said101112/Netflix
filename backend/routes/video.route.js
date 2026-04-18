import express from 'express';
import multer from 'multer';
import { uploadVideo, getVideos, streamVideo } from '../controllers/video.controller.js';
import { protectedRoute } from '../middlewares/protectedRoute.js';

const router = express.Router();
// Store file in Memory buffer to stream directly to MinIO
const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload', protectedRoute, upload.single('videoFile'), uploadVideo);
router.get('/', protectedRoute, getVideos);
router.get('/:id/stream', protectedRoute, streamVideo);

export default router;
