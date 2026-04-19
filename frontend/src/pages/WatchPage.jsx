import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import WatchPageSkeleton from '../components/skeletons/WatchPageSkeleton';

const WatchPage = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideoDetails = async () => {
      try {
        const res = await axios.get('/api/v1/videos');
        const found = res.data.content.find(v => v._id === id);
        if (found) setVideo(found);
      } catch (error) {
        console.error('Error fetching stream details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideoDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black p-10">
        <WatchPageSkeleton />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="bg-black text-white min-h-screen pt-24 text-center">
        <Navbar />
        <h2 className="text-3xl font-bold text-red-600 mt-10">Contenu introuvable 😥</h2>
        <Link to="/" className="text-white hover:underline mt-4 inline-block">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Link to="/" className="inline-flex items-center text-zinc-400 hover:text-white mb-6 transition-colors">
          <ArrowLeft className="mr-2" size={20} /> Accueil
        </Link>
        
        {/* video player */}
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl ring-1 ring-zinc-800">
          <video 
            controls 
            autoPlay 
            className="w-full h-full object-contain"
            src={`/api/v1/videos/${id}/play`}
            poster={`/api/v1/videos/${id}/thumbnail`}
          >
            Your browser does not support HTML5 video.
          </video>
        </div>

        {/* content details */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 max-w-6xl mx-auto my-12">
          <div className="mb-4 md:mb-0 w-full md:w-2/3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance flex items-center gap-4">
              {video.title}
            </h1>
            <p className="mt-2 text-lg text-zinc-400 font-semibold">
              {new Date(video.createdAt).getFullYear()} |{' '}
              <span className="text-red-600 px-2 border border-red-600 rounded text-sm">{video.category}</span>
            </p>
            <p className="mt-4 text-balance text-zinc-300 text-sm md:text-lg leading-relaxed">
              {video.description}
            </p>
          </div>

          <div className="p-1 rounded-xl h-auto w-full md:w-1/3 group relative overflow-hidden ring-1 ring-zinc-800 bg-zinc-900">
            <img
              src={`/api/v1/videos/${id}/thumbnail`}
              alt={video.title}
              className="w-full rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchPage;
