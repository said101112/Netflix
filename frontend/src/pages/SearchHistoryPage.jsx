import { useEffect, useState } from 'react';
import { CircleOff, Trash, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

import Navbar from '../components/Navbar';
import { formatDate } from '../utils/formatDate.js';
import { SMALL_IMG_BASE_URL } from '../utils/constants.js';

const SearchHistoryPage = () => {
  const [searchHistory, setSearchHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSearchHistory = async () => {
      try {
        const res = await axios.get('api/v1/search/history');
        if (res.data) setSearchHistory(res.data.content.searchHistory);
      } catch (error) {
        setSearchHistory([]);
      } finally {
        setLoading(false);
      }
    };
    getSearchHistory();
  }, []);

  const handleDelete = async (entry) => {
    try {
      await axios.delete(`/api/v1/search/history/${entry.id}`);
      setSearchHistory(searchHistory.filter((item) => item.id !== entry.id));
      toast.success('Search entry removed');
    } catch (error) {
      toast.error('Failed to delete search item');
    }
  };

  const typeBadge = {
    movie: 'bg-vimo-brand/20 text-vimo-brand',
    tv: 'bg-indigo-500/20 text-indigo-400',
    person: 'bg-emerald-500/20 text-emerald-400',
  };

  return (
    <div className="bg-vimo-bg text-white min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 pt-32 pb-12">
        <div className="flex items-center gap-3 mb-10">
          <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
            <Clock className="size-6 text-vimo-brand" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Search History</h1>
            <p className="text-vimo-muted text-sm">Manage your recent discoveries</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-40">
             <div className="size-10 border-4 border-vimo-brand/20 border-t-vimo-brand rounded-full animate-spin"></div>
          </div>
        ) : searchHistory?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-40 bg-white/[0.02] border border-dashed border-white/10 rounded-3xl">
            <CircleOff className="size-16 text-white/10 mb-4" />
            <p className="text-vimo-secondary text-lg">Your search history is empty.</p>
            <p className="text-vimo-muted text-sm mt-1">Start exploring the Vimo library.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {searchHistory?.map((entry) => (
              <div 
                key={entry.id} 
                className="group bg-vimo-card p-5 rounded-3xl border border-white/5 hover:border-white/10 hover:bg-vimo-surface transition-all duration-300 flex items-center gap-4 relative"
              >
                <div className="relative shrink-0">
                  {entry.image === null ? (
                    <div className="size-16 rounded-2xl flex justify-center items-center bg-vimo-surface border border-white/5">
                      <CircleOff className="text-vimo-muted size-6" />
                    </div>
                  ) : (
                    <img
                      src={SMALL_IMG_BASE_URL + entry.image}
                      alt="History"
                      className="size-16 rounded-2xl object-cover border border-white/5"
                    />
                  )}
                  <span className={`absolute -top-2 -left-2 py-0.5 px-2 rounded-lg text-[9px] font-bold uppercase tracking-wider border border-white/5 shadow-xl ${typeBadge[entry.searchType] || typeBadge.movie}`}>
                    {entry.searchType}
                  </span>
                </div>

                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-sm font-semibold truncate group-hover:text-vimo-brand transition-vimo">{entry.name}</span>
                  <span className="text-vimo-muted text-[11px] mt-1 flex items-center gap-1">
                    <Clock className="size-3" />
                    {formatDate(entry.createdAt)}
                  </span>
                </div>

                <button
                  onClick={() => handleDelete(entry)}
                  className="p-2 rounded-xl bg-white/0 hover:bg-red-500/10 text-vimo-muted hover:text-red-500 transition-vimo md:opacity-0 group-hover:opacity-100"
                  title="Remove from history"
                >
                  <Trash className="size-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchHistoryPage;
