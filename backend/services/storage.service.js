import * as Minio from 'minio';
import { ENV_VARS } from '../config/env.config.js';

// Initialize the MinIO Client
export const minioClient = new Minio.Client({
  endPoint: ENV_VARS.MINIO_ENDPOINT || 'localhost',
  port: parseInt(ENV_VARS.MINIO_PORT) || 9000,
  useSSL: ENV_VARS.MINIO_USE_SSL === 'true',
  accessKey: ENV_VARS.MINIO_ACCESS_KEY || 'minioadmin',
  secretKey: ENV_VARS.MINIO_SECRET_KEY || 'minioadmin',
});

const BUCKET_NAME = 'videos';

// Ensure bucket exists on startup
export const initStorage = async () => {
  try {
    const exists = await minioClient.bucketExists(BUCKET_NAME);
    if (!exists) {
      await minioClient.makeBucket(BUCKET_NAME, 'us-east-1');
      console.log(`Bucket '${BUCKET_NAME}' created successfully.`);
    } else {
      console.log(`Bucket '${BUCKET_NAME}' already exists.`);
    }
  } catch (err) {
    console.error("MinIO connection failed:", err.message);
  }
};

// Upload binary buffer to MinIO
export const uploadToMinio = async (fileBuffer, originalName, mimetype) => {
  const objectKey = `movies/${Date.now()}_${originalName.replace(/\s+/g, '_')}`;
  const metaData = { 'Content-Type': mimetype };

  await minioClient.putObject(BUCKET_NAME, objectKey, fileBuffer, Buffer.byteLength(fileBuffer), metaData);
  return objectKey;
};

// Generate presigned URL for secure frontend streaming (expires in 2 hours)
export const getPresignedStreamUrl = async (objectKey) => {
  return await minioClient.presignedGetObject(BUCKET_NAME, objectKey, 2 * 60 * 60);
};
