import * as Minio from 'minio';

const endPoint = process.env.MINIO_ENDPOINT || 'localhost';
const port = parseInt(process.env.MINIO_PORT) || 9000;
const useSSL = process.env.MINIO_USE_SSL === 'true';
const accessKey = process.env.MINIO_ACCESS_KEY || 'minioadmin';
const secretKey = process.env.MINIO_SECRET_KEY || 'minioadmin';

export const minioClient = new Minio.Client({
  endPoint,
  port,
  useSSL,
  accessKey,
  secretKey,
});

const BUCKET_NAME = 'videos';

export const initStorage = async () => {
  try {
    const exists = await minioClient.bucketExists(BUCKET_NAME);
    if (!exists) {
      await minioClient.makeBucket(BUCKET_NAME, 'us-east-1');
      console.log(`MinIO bucket '${BUCKET_NAME}' created successfully.`);
    } else {
      console.log(`MinIO bucket '${BUCKET_NAME}' already exists.`);
    }
  } catch (error) {
    console.error('Error initializing MinIO storage:', error);
  }
};

export const uploadToMinio = async (fileBuffer, originalName, mimetype) => {
  const objectKey = `movies/${Date.now()}_${originalName.replace(/\s+/g, '_')}`;
  const metaData = { 'Content-Type': mimetype };
  await minioClient.putObject(BUCKET_NAME, objectKey, fileBuffer, Buffer.byteLength(fileBuffer), metaData);
  return objectKey;
};

export const getPresignedStreamUrl = async (objectKey) => {
  return await minioClient.presignedGetObject(BUCKET_NAME, objectKey, 2 * 60 * 60);
};
