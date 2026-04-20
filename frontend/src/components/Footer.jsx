import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-bold text-white tracking-tight">VIMO</span>
          <div className="w-1 h-1 rounded-full bg-vimo-brand"></div>
        </div>

        <div className="flex gap-6 text-xs text-vimo-muted">
          <a href="#" className="hover:text-vimo-secondary transition-vimo">Terms</a>
          <a href="#" className="hover:text-vimo-secondary transition-vimo">Privacy</a>
          <a href="#" className="hover:text-vimo-secondary transition-vimo">Contact</a>
        </div>

        <p className="text-xs text-vimo-muted flex items-center gap-1.5">
          Made with <Heart className="size-3 text-vimo-accent fill-vimo-accent" />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
