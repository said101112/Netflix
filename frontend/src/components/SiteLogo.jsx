import { Link } from 'react-router-dom';

const Logo = ({ className, ...props }) => {
  return (
    <Link to="/" {...props} className={`outline-none flex items-baseline gap-0.5 group ${className}`}>
      <span className="text-2xl md:text-3xl font-black tracking-tight text-white transition-vimo group-hover:text-vimo-brand">
        VIMO
      </span>
      <div className="w-1.5 h-1.5 rounded-full bg-vimo-brand mb-0.5"></div>
    </Link>
  );
};

export default Logo;
