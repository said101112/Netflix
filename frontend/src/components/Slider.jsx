import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Slider = ({ title, children }) => {
  const sliderRef = useRef(null);
  const [showArrows, setShowArrows] = useState(false);

  const slideLeft = () => {
    if (sliderRef.current) sliderRef.current.scrollBy({ left: -sliderRef.current.offsetWidth, behavior: 'smooth' });
  };

  const slideRight = () => {
    if (sliderRef.current) sliderRef.current.scrollBy({ left: sliderRef.current.offsetWidth, behavior: 'smooth' });
  };

  return (
    <div
      className="text-white relative px-5 md:px-20"
      onMouseEnter={() => setShowArrows(true)}
      onMouseLeave={() => setShowArrows(false)}
    >
      <h2 className="text-base font-semibold mb-4 text-vimo-secondary uppercase tracking-wider">{title}</h2>
      <div className="flex space-x-3 overflow-x-auto no-scrollbar" ref={sliderRef}>
        {children}
      </div>

      {/* Arrows */}
      {showArrows && (
        <>
          <button
            className="absolute top-1/2 left-5 md:left-20 -translate-y-1/2 flex items-center justify-center size-10 rounded-lg bg-vimo-bg/80 backdrop-blur-sm ring-1 ring-white/10 hover:ring-white/20 text-white z-10 transition-vimo"
            onClick={slideLeft}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            className="absolute top-1/2 right-5 md:right-20 -translate-y-1/2 flex items-center justify-center size-10 rounded-lg bg-vimo-bg/80 backdrop-blur-sm ring-1 ring-white/10 hover:ring-white/20 text-white z-10 transition-vimo"
            onClick={slideRight}
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
};

export default Slider;
