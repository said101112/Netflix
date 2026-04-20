import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Play } from 'lucide-react';
import axios from 'axios';

import Navbar from '../../components/Navbar';
import Slider from '../../components/Slider';
import CategoryCard from '../../components/CategoryCard';
import HomeScreenSkeleton from '../../components/skeletons/HomeScreenSkeleton';

import { useContentStore } from '../../store/content.store.js';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [videos, setVideos] = useState({ Movie: [], TV: [] });
  const [heroVideo, setHeroVideo] = useState(null);
  
  const { contentType, setContentType } = useContentStore();
  const [filter, setFilter] = useState('All');

  // Sync with store (Navbar navigation)
  useEffect(() => {
    if (contentType === 'movie') setFilter('Movies');
    if (contentType === 'tv') setFilter('TV Series');
  }, [contentType]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get('/api/v1/videos');
        const allVideos = res.data.content;

        if (allVideos.length > 0) {
          setHeroVideo(allVideos[0]);
        }

        const categorized = {
          Movie: allVideos.filter(v => v.category?.toLowerCase() === 'movie'),
          TV: allVideos.filter(v => v.category?.toLowerCase() === 'tv'),
        };

        setVideos(categorized);
      } catch (error) {
        console.error('Error fetching videos', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  if (loading) return <HomeScreenSkeleton />;

  const hasAnyVideos = videos.Movie.length > 0 || videos.TV.length > 0;

  return (
    <>
      {/* Hero */}
      <div className="relative h-screen text-white">
        <Navbar />
        {heroVideo && heroVideo.thumbnailKey ? (
          <img
            src={`/api/v1/videos/${heroVideo._id}/thumbnail`}
            alt="hero"
            className="absolute top-0 left-0 w-full h-full object-cover -z-50 opacity-60 transition-opacity duration-1000"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <div className="absolute top-0 left-0 w-full h-full bg-vimo-card/40 -z-50" />
        )}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-vimo-bg via-vimo-bg/40 to-transparent -z-50" aria-hidden="true" />
        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center px-8 md:px-16 lg:px-32">
          {heroVideo ? (
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-0.5 bg-vimo-brand text-[10px] font-black uppercase tracking-widest rounded-sm">VIMO ORIGINAL</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-balance leading-[0.9] tracking-tighter uppercase">
                {heroVideo.title}
              </h1>
              <p className="mt-6 text-sm md:text-base font-medium text-vimo-secondary flex items-center gap-3">
                <span className="text-vimo-brand">{new Date(heroVideo.createdAt).getFullYear()}</span>
                <span className="w-1 h-1 rounded-full bg-vimo-muted" />
                <span>{heroVideo.category === 'TV' ? 'TV SERIES' : 'MOVIE'}</span>
                <span className="w-1 h-1 rounded-full bg-vimo-muted" />
                <span className="px-1.5 py-0.5 border border-vimo-border rounded text-[10px]">HD</span>
              </p>
              <p className="mt-4 text-sm md:text-lg text-vimo-secondary/70 leading-relaxed max-w-xl">
                {heroVideo.description?.length > 180
                  ? heroVideo.description.slice(0, 180) + '...'
                  : heroVideo.description}
              </p>
              <div className="mt-8 flex items-center gap-4">
                <Link
                  to={`/watch/${heroVideo._id}`}
                  className="flex items-center bg-white text-vimo-bg font-bold text-sm py-3 px-8 rounded hover:bg-vimo-brand hover:text-white transition-vimo"
                >
                  <Play className="size-4 mr-2 fill-current" /> PLAY
                </Link>
                <Link
                  to={`/watch/${heroVideo._id}`}
                  className="flex items-center bg-white/10 backdrop-blur-md text-white font-bold text-sm py-3 px-8 rounded border border-white/10 hover:bg-white/20 transition-vimo"
                >
                  <Info className="size-4 mr-2" /> MORE INFO
                </Link>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">
                START <span className="text-vimo-brand">VIMO</span>ING
              </h1>
              <p className="text-xl text-vimo-secondary font-medium">No content uploaded yet. Use the admin panel to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative -mt-32 z-10 space-y-16 pb-20">
        {/* Filter Bar */}
        <div className="px-8 md:px-16 flex items-center justify-between">
          <div className="flex gap-2 bg-vimo-surface/50 backdrop-blur-md p-1 rounded-lg border border-white/5">
            {['All', 'Movies', 'TV Series'].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-6 py-1.5 rounded-md text-[11px] font-black uppercase tracking-wider transition-vimo ${
                  filter === t ? 'bg-vimo-brand text-white shadow-lg' : 'text-vimo-secondary hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          
          <div className="hidden md:flex items-center gap-2 text-[10px] font-bold text-vimo-muted uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Platform Active
          </div>
        </div>

        {/* Dynamic Sliders */}
        {hasAnyVideos ? (
          <div className="space-y-16">
            {/* Always show a "Trending" section for all content */}
            {filter === 'All' && (
              <Slider title="Trending Highlights">
                {[...videos.Movie, ...videos.TV].map((item) => (
                  <CategoryCard key={item._id} item={item} />
                ))}
              </Slider>
            )}

            {(filter === 'All' || filter === 'Movies') && videos.Movie.length > 0 && (
              <Slider title="Featured Movies">
                {videos.Movie.map((item) => (
                  <CategoryCard key={item._id} item={item} />
                ))}
              </Slider>
            )}

            {(filter === 'All' || filter === 'TV Series') && videos.TV.length > 0 && (
              <Slider title="TV Series Collection">
                {videos.TV.map((item) => (
                  <CategoryCard key={item._id} item={item} />
                ))}
              </Slider>
            )}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-vimo-muted text-sm uppercase tracking-[0.2em]">No tracks match your selection</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
