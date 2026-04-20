import express from 'express';
import multer from 'multer';
import { uploadVideo, getVideos, streamVideo, playVideoData, getThumbnailData, searchVideos } from '../controllers/video.controller.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', getVideos);
router.get('/search/:query', searchVideos);
router.post('/upload', upload.fields([{ name: 'videoFile', maxCount: 1 }, { name: 'thumbnailFile', maxCount: 1 }]), uploadVideo);
router.get('/:id/stream', streamVideo);
router.get('/:id/play', playVideoData);
router.get('/:id/thumbnail', getThumbnailData);

export default router;
