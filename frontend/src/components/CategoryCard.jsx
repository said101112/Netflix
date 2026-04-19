import { Link } from 'react-router-dom';

const CategoryCard = ({ item }) => {
  return (
    <Link to={`/watch/${item._id}`} className="min-w-[140px] sm:min-w-[200px] md:min-w-[220px] relative group overflow-hidden rounded-md bg-zinc-900 block aspect-[2/3]">
      {item.thumbnailKey ? (
          <img
          className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-110"
          src={`/api/v1/videos/${item._id}/thumbnail`}
          alt={item.title}
          />
      ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-zinc-600 bg-zinc-800 text-center p-2">
              <span className="mb-2">🎬</span> No Image
          </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="text-sm font-bold text-white shadow-sm">{item.title}</h3>
      </div>
    </Link>
  );
};

export default CategoryCard;

