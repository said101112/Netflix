import { useState, useEffect, useCallback } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import axios from 'axios';

import Card from '../components/Card';
import Navbar from '../components/Navbar';
import { useContentStore } from '../store/content.store.js';

const SearchPage = () => {
  const [activeTab, setActiveTab] = useState('movie');
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { setContentType } = useContentStore();

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    tab === 'movie' ? setContentType('movie') : setContentType('tv');
    setSearchTerm('');
    setResults([]);
  };

  const performSearch = useCallback(async (query) => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    try {
      // 1. Search in local Vimo database (only for movie/tv)
      let localResults = [];
      if (activeTab !== 'person') {
        try {
          const localRes = await axios.get(`/api/v1/videos/search/${query}?type=${activeTab}`);
          localResults = localRes.data.content || [];
        } catch (localErr) {
          console.log('Local search failed');
        }
      }
      
      // 2. Search in TMDB discovery
      let tmdbResults = [];
      try {
        const tmdbRes = await axios.get(`/api/v1/search/${activeTab}/${query}`);
        tmdbResults = tmdbRes.data.content || [];
      } catch (tmdbErr) {
        console.log('TMDB search skipped/failed');
      }

      // 3. Merge results (local first)
      const merged = [...localResults, ...tmdbResults];
      setResults(merged);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [activeTab]);

  // Debounce effect
  useEffect(() => {
    const timer = setTimeout(() => {
      performSearch(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, performSearch]);

  const tabs = [
    { key: 'movie', label: 'Movies' },
    { key: 'tv', label: 'TV Shows' },
    { key: 'person', label: 'Person' },
  ];

  return (
    <div className="text-white bg-vimo-bg min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 pt-28 pb-12">
        {/* Tabs */}
        <div className="flex justify-center gap-1 mb-10 bg-white/5 p-1 rounded-full w-fit mx-auto border border-white/5">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-vimo ${
                activeTab === key
                  ? 'bg-vimo-brand text-white shadow-lg shadow-vimo-brand/20'
                  : 'text-vimo-secondary hover:text-white'
              }`}
              onClick={() => handleTabChange(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Search bar */}
        <div className="relative mb-16 max-w-2xl mx-auto group">
          <div className={`absolute inset-0 bg-vimo-brand/5 blur-xl transition-vimo opacity-0 group-focus-within:opacity-100`}></div>
          <div className="relative flex items-center bg-white/5 border border-white/10 rounded-2xl focus-within:border-vimo-brand/40 focus-within:bg-white/10 transition-vimo overflow-hidden shadow-2xl">
            <div className="pl-5 text-vimo-secondary">
              {isLoading ? (
                <Loader2 className="size-5 animate-spin text-vimo-brand" />
              ) : (
                <Search className="size-5 group-focus-within:text-vimo-brand transition-vimo" />
              )}
            </div>
            <input
              type="text"
              value={searchTerm}
              placeholder={`Search for ${activeTab === 'movie' ? 'movies' : activeTab === 'tv' ? 'TV series' : 'people'}...`}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-4 bg-transparent text-white placeholder:text-vimo-muted text-base focus:outline-none"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="pr-5 text-vimo-muted hover:text-white transition-vimo"
              >
                <X className="size-5" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {results.map((result) => (
              <div key={result._id || result.id} className="animate-in fade-in zoom-in-95 duration-300">
                <Card 
                  data={result} 
                  type={activeTab} 
                  onClick={() => setContentType(activeTab)} 
                />
              </div>
            ))}
          </div>
        ) : searchTerm.length > 2 && !isLoading && (
          <div className="text-center py-20">
            <p className="text-vimo-secondary text-lg">No results found for &ldquo;{searchTerm}&rdquo;</p>
            <p className="text-vimo-muted text-sm mt-2">Try checking for typos or use different keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
