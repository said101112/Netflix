import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

const CategoryCard = ({ item }) => {
  return (
    <Link
      to={`/watch/${item._id}`}
      className="min-w-[140px] sm:min-w-[200px] md:min-w-[220px] relative group overflow-hidden rounded-lg bg-vimo-card block aspect-[2/3] ring-1 ring-white/5 hover:ring-vimo-brand/30 transition-vimo"
    >
      {item.thumbnailKey ? (
        <img
          className="object-cover w-full h-full transition-vimo group-hover:scale-105"
          src={`/api/v1/videos/${item._id}/thumbnail`}
          alt={item.title}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-vimo-muted bg-vimo-surface text-center p-2">
          <span className="text-2xl mb-2">🎬</span>
          <span className="text-xs">No Preview</span>
        </div>
      )}

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-vimo flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center translate-y-2 group-hover:translate-y-0 transition-vimo">
          <Play className="fill-vimo-bg text-vimo-bg size-4 ml-0.5" />
        </div>
        <h3 className="text-sm font-medium text-white px-3 text-center line-clamp-2">{item.title}</h3>
      </div>
    </Link>
  );
};

export default CategoryCard;
