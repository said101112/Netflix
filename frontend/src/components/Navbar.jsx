import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, Menu, Search, X } from 'lucide-react';

import Logo from './SiteLogo';
import { useAuthStore } from '../store/auth.store.js';
import { useContentStore } from '../store/content.store.js';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const { user, logout } = useAuthStore();
  const { contentType, setContentType } = useContentStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path, type) => {
    if (path === '/history') return location.pathname === '/history';
    if (path === '/') {
      if (location.pathname !== '/') return false;
      return contentType === type;
    }
    return false;
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-vimo ${
        scrolled ? 'bg-vimo-bg/95 backdrop-blur-md border-b border-white/5 py-1' : 'bg-transparent py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
        <div className="flex items-center gap-10">
          <Logo />
          
          {/* Desktop nav */}
          <nav className="hidden sm:flex items-center gap-1">
            <Link 
              to="/" 
              className={`px-4 py-2 text-sm font-medium transition-vimo rounded-full ${
                isActive('/', 'movie') ? 'text-vimo-brand bg-vimo-brand/10' : 'text-vimo-secondary hover:text-white'
              }`}
              onClick={() => setContentType('movie')}
            >
              Movies
            </Link>
            <Link 
              to="/" 
              className={`px-4 py-2 text-sm font-medium transition-vimo rounded-full ${
                isActive('/', 'tv') ? 'text-vimo-brand bg-vimo-brand/10' : 'text-vimo-secondary hover:text-white'
              }`}
              onClick={() => setContentType('tv')}
            >
              TV Series
            </Link>
            <Link 
              to="/history" 
              className={`px-4 py-2 text-sm font-medium transition-vimo rounded-full ${
                isActive('/history') ? 'text-vimo-brand bg-vimo-brand/10' : 'text-vimo-secondary hover:text-white'
              }`}
            >
              History
            </Link>
          </nav>
        </div>

        <div className="flex gap-4 items-center">
          <Link to="/search" className="p-2.5 rounded-full hover:bg-white/10 transition-vimo text-vimo-secondary hover:text-white">
            <Search className="size-5" />
          </Link>
          
          <div className="flex items-center gap-3 pl-4 border-l border-white/10">
            <img src={user.profilePic} alt="Profile" className="h-8 w-8 rounded-lg object-cover ring-1 ring-white/20" />
            <button 
              onClick={logout} 
              className="p-2.5 rounded-full hover:bg-red-500/10 transition-vimo text-vimo-secondary hover:text-red-500"
              title="Logout"
            >
              <LogOut className="size-5" />
            </button>
            <button className="sm:hidden p-2.5 rounded-full hover:bg-white/10 transition-vimo text-vimo-secondary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <nav className="sm:hidden border-t border-white/5 bg-vimo-bg/98 backdrop-blur-xl px-6 py-4 space-y-2 animate-in fade-in slide-in-from-top-4 duration-300">
          <Link 
            to="/" 
            className={`block px-4 py-3 text-sm font-medium rounded-xl transition-vimo ${
              isActive('/', 'movie') ? 'bg-vimo-brand/10 text-vimo-brand' : 'text-vimo-secondary hover:bg-white/5'
            }`}
            onClick={() => { setContentType('movie'); setIsMenuOpen(false); }}
          >
            Movies
          </Link>
          <Link 
            to="/" 
            className={`block px-4 py-3 text-sm font-medium rounded-xl transition-vimo ${
              isActive('/', 'tv') ? 'bg-vimo-brand/10 text-vimo-brand' : 'text-vimo-secondary hover:bg-white/5'
            }`}
            onClick={() => { setContentType('tv'); setIsMenuOpen(false); }}
          >
            TV Series
          </Link>
          <Link 
            to="/history" 
            className={`block px-4 py-3 text-sm font-medium rounded-xl transition-vimo ${
              isActive('/history') ? 'bg-vimo-brand/10 text-vimo-brand' : 'text-vimo-secondary hover:bg-white/5'
            }`}
            onClick={() => setIsMenuOpen(false)}
          >
            History
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
