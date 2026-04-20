import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import WatchPageSkeleton from '../components/skeletons/WatchPageSkeleton';

import { useContentStore } from '../store/content.store.js';

const WatchPage = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [trailers, setTrailers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { contentType } = useContentStore();

  const isLocal = id.length === 24; // MongoDB ObjectID length

  useEffect(() => {
    const fetchContent = async () => {
      try {
        if (isLocal) {
          const res = await axios.get('/api/v1/videos');
          const found = res.data.content.find((v) => v._id === id);
          if (found) setVideo(found);
        } else {
          // TMDB discovery
          const [detailsRes, trailersRes] = await Promise.all([
            axios.get(`/api/v1/${contentType}/${id}/details`),
            axios.get(`/api/v1/${contentType}/${id}/trailers`),
          ]);
          setVideo(detailsRes.data.content);
          setTrailers(trailersRes.data.content);
        }
      } catch (error) {
        console.error('Error fetching content:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [id, isLocal, contentType]);

  if (loading) {
    return (
      <div className="min-h-screen bg-vimo-bg p-10">
        <WatchPageSkeleton />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="bg-vimo-bg text-white min-h-screen pt-28 text-center px-6">
        <Navbar />
        <h2 className="text-2xl font-bold mt-10">Content not found</h2>
        <p className="text-vimo-secondary mt-2 mb-6">The video you&apos;re looking for doesn&apos;t exist.</p>
        <Link to="/" className="text-sm text-vimo-brand hover:underline">← Back to browse</Link>
      </div>
    );
  }

  return (
    <div className="bg-vimo-bg text-white min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16">
        <Link to="/" className="inline-flex items-center text-sm text-vimo-secondary hover:text-white mb-6 transition-vimo group">
          <ArrowLeft className="mr-1.5 size-4 group-hover:-translate-x-0.5 transition-vimo" /> Back
        </Link>

        {/* Player */}
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden ring-1 ring-white/10 relative">
          {isLocal ? (
            <video
              controls
              autoPlay
              className="w-full h-full object-contain"
              src={`/api/v1/videos/${id}/play`}
              poster={`/api/v1/videos/${id}/thumbnail`}
            >
              Your browser does not support HTML5 video.
            </video>
          ) : trailers.length > 0 ? (
            <iframe
              className="w-full h-full border-none"
              src={`https://www.youtube.com/embed/${trailers[0].key}?autoplay=1`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="flex items-center justify-center h-full text-vimo-secondary bg-vimo-surface">
              No trailer available for this content.
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col md:flex-row gap-10 mt-10">
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold">{video.title || video.name}</h1>
            <div className="mt-3 flex items-center gap-3 text-sm text-vimo-secondary">
              <span>{new Date(video.createdAt || video.release_date || video.first_air_date).getFullYear()}</span>
              <span className="w-1 h-1 rounded-full bg-vimo-muted"></span>
              <span className="text-vimo-brand text-xs font-semibold uppercase tracking-wider bg-vimo-brand/10 px-2.5 py-0.5 rounded">
                {(video.category || contentType).toUpperCase()}
              </span>
            </div>
            <p className="mt-5 text-sm md:text-base text-vimo-secondary leading-relaxed">
              {video.description || video.overview}
            </p>
          </div>

          <div className="w-full md:w-64 shrink-0">
            <img
              src={isLocal ? `/api/v1/videos/${id}/thumbnail` : `https://image.tmdb.org/t/p/w500${video.poster_path}`}
              alt={video.title || video.name}
              className="w-full rounded-lg ring-1 ring-white/5"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchPage;
