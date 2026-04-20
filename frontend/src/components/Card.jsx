import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { ORIGIN_IMG_BASE_URL } from '../utils/constants.js';

const Card = ({ data, type, onClick }) => {
  const isLocal = !!data._id;
  const imageSrc = isLocal 
    ? `/api/v1/videos/${data._id}/thumbnail`
    : (type === 'person' ? ORIGIN_IMG_BASE_URL + data.profile_path : ORIGIN_IMG_BASE_URL + data.poster_path);
  
  const linkTo = isLocal ? `/watch/${data._id}` : `/watch/${data.id}`;

  return (
    <div className="group transition-vimo">
      <div className="rounded-lg h-64 md:h-96 relative overflow-hidden bg-vimo-card ring-1 ring-white/5 group-hover:ring-vimo-brand/30 transition-vimo">
        <Link to={linkTo} onClick={onClick} className="block h-full w-full overflow-hidden">
          <img
            src={imageSrc}
            alt={data.title || data.name}
            className="h-full w-full object-cover transition-vimo group-hover:scale-105"
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 z-30 opacity-0 group-hover:opacity-100 transition-vimo bg-black/50 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center scale-90 group-hover:scale-100 transition-vimo">
              <Play className="fill-vimo-bg text-vimo-bg ml-0.5 size-5" />
            </div>
          </div>
        </Link>
      </div>
      <h2 className="mt-2.5 text-xs lg:text-sm font-medium text-vimo-secondary group-hover:text-vimo-primary transition-vimo line-clamp-1">
        {data.title || data.name}
      </h2>
    </div>
  );
};

export default Card;
