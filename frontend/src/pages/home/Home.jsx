import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Play } from 'lucide-react';
import axios from 'axios';

import Navbar from '../../components/Navbar';
import Slider from '../../components/Slider';
import CategoryCard from '../../components/CategoryCard';
import HomeScreenSkeleton from '../../components/skeletons/HomeScreenSkeleton';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [videos, setVideos] = useState({ Movie: [], TV: [] });
  const [heroVideo, setHeroVideo] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get('/api/v1/videos');
        const allVideos = res.data.content;
        
        if (allVideos.length > 0) {
          setHeroVideo(allVideos[0]); // first uploaded video as hero
        }
        
        const categorized = {
          Movie: allVideos.filter(v => v.category === 'Movie'),
          TV: allVideos.filter(v => v.category === 'TV'),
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

  return (
    <>
      {/* Hero content section */}
      <div className="relative h-screen text-white">
        <Navbar />
        {heroVideo && (
            <img
            src={`/api/v1/videos/${heroVideo._id}/thumbnail`}
            alt="hero image"
            className="absolute top-0 left-0 w-full h-full object-cover -z-50 opacity-80"
            />
        )}
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 -z-50" aria-hidden="true" />
        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center px-8 md:px-16 lg:32">
          <div className="bg-gradient-to-br from-black to-transparent absolute top-0 left-0 w-full h-full -z-10" />
          
          {heroVideo ? (
            <div className="max-w-2xl">
                <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-balance">
                {heroVideo.title}
                </h1>
                <p className="mt-2 text-md">
                {new Date(heroVideo.createdAt).getFullYear()} | {heroVideo.category}
                </p>
                <p className="mt-4 md:mb-8 text-balance text-xs md:text-lg leading-5">
                {heroVideo.description?.length > 200
                    ? heroVideo.description.slice(0, 200) + '...'
                    : heroVideo.description}
                </p>
                <div className="mt-8 md:mt-2 flex gap-2">
                <Link
                    to={`/watch/${heroVideo._id}`}
                    className="flex items-center bg-white font-bold text-black py-2 px-3 rounded-lg hover:bg-white/80"
                >
                    <Play className="size-4 mr-2 fill-black" /> Watch Now
                </Link>
                <Link
                    to={`/watch/${heroVideo._id}`}
                    className="flex items-center bg-gray-500/95 hover:bg-gray-500 text-black py-2 px-4 rounded-lg"
                >
                    <Info className="size-4 mr-2" /> More Info
                </Link>
                </div>
            </div>
          ) : (
            <div className="max-w-2xl text-center mx-auto">
              <h1 className="text-4xl font-bold mb-4">Bienvenue sur votre plateforme Netflix</h1>
              <p className="text-xl text-gray-300">Aucun contenu n'a été ajouté pour l'instant.</p>
            </div>
          )}
        </div>
      </div>

      {/* Categories slider */}
      <div className="flex flex-col gap-2 md:gap-8 py-10 bg-black">
        {videos.Movie.length > 0 && (
          <Slider title="Films">
            {videos.Movie.map((item) => (
              <CategoryCard key={item._id} item={item} />
            ))}
          </Slider>
        )}
        
        {videos.TV.length > 0 && (
          <Slider title="Séries TV">
            {videos.TV.map((item) => (
              <CategoryCard key={item._id} item={item} />
            ))}
          </Slider>
        )}
      </div>
    </>
  );
};

export default Home;
