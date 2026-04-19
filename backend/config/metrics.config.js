import promBundle from 'express-prom-bundle';
import client from 'prom-client';

/**
 * Custom Netflix Clone business metrics.
 * These track domain-specific events beyond standard HTTP metrics.
 */

// --- Video Streaming Metrics ---
export const videoStreamsTotal = new client.Counter({
  name: 'netflix_video_streams_total',
  help: 'Total number of video stream requests',
  labelNames: ['category', 'quality'],
});

export const activeStreams = new client.Gauge({
  name: 'netflix_active_streams',
  help: 'Number of currently active video streams',
});

export const streamBytesTotal = new client.Counter({
  name: 'netflix_stream_bytes_total',
  help: 'Total bytes streamed to clients',
  labelNames: ['category'],
});

export const streamDuration = new client.Histogram({
  name: 'netflix_stream_duration_seconds',
  help: 'Duration of video stream sessions in seconds',
  buckets: [10, 30, 60, 120, 300, 600, 1800, 3600],
});

// --- User / Auth Metrics ---
export const userLoginsTotal = new client.Counter({
  name: 'netflix_user_logins_total',
  help: 'Total number of user login attempts',
  labelNames: ['status'], // 'success' or 'failure'
});

export const userSignupsTotal = new client.Counter({
  name: 'netflix_user_signups_total',
  help: 'Total number of user registrations',
  labelNames: ['status'],
});

// --- Video Upload (Admin) Metrics ---
export const videoUploadsTotal = new client.Counter({
  name: 'netflix_video_uploads_total',
  help: 'Total number of video uploads by admin',
  labelNames: ['status'], // 'success' or 'failure'
});

export const uploadSizeBytes = new client.Histogram({
  name: 'netflix_upload_size_bytes',
  help: 'Size of uploaded video files in bytes',
  buckets: [1e6, 5e6, 10e6, 50e6, 100e6, 500e6, 1e9], // 1MB to 1GB
});

// --- Search Metrics ---
export const searchQueriesTotal = new client.Counter({
  name: 'netflix_search_queries_total',
  help: 'Total number of search queries',
  labelNames: ['type'], // 'movie', 'tv', 'person'
});

// --- Database Metrics ---
export const dbOperationDuration = new client.Histogram({
  name: 'netflix_db_operation_duration_seconds',
  help: 'Duration of database operations',
  labelNames: ['operation', 'collection'],
  buckets: [0.001, 0.005, 0.01, 0.05, 0.1, 0.5, 1, 5],
});

/**
 * Creates and returns the express-prom-bundle middleware.
 * This automatically collects HTTP request duration, count, and status metrics.
 *
 * @returns {Function} Express middleware for Prometheus metrics
 */
export const metricsMiddleware = promBundle({
  includeMethod: true,
  includePath: true,
  includeStatusCode: true,
  includeUp: true,
  metricsPath: '/api/v1/metrics',
  promClient: {
    collectDefaultMetrics: {
      timeout: 5000,
    },
  },
  // Normalize dynamic route parameters to avoid cardinality explosion
  normalizePath: [
    ['^/api/v1/movie/.*', '/api/v1/movie/#id'],
    ['^/api/v1/tv/.*', '/api/v1/tv/#id'],
    ['^/api/v1/search/.*', '/api/v1/search/#query'],
    ['^/api/v1/videos/stream/.*', '/api/v1/videos/stream/#key'],
    ['^/api/v1/videos/.*', '/api/v1/videos/#id'],
  ],
  // Customize bucket boundaries for HTTP duration histogram
  buckets: [0.003, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10],
});
