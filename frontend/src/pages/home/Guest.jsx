import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Logo from '../../components/SiteLogo';

const Guest = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/signup?email=' + email);
  };

  return (
    <div className="w-full relative">
      <div className="w-full hero-bg">
        {/* navbar */}
        <header className="max-w-6xl mx-auto flex items-center justify-between p-6">
          <Logo />
          <Link to="/login" className="text-white bg-vimo-brand hover:bg-vimo-brand-light text-sm font-medium py-2 px-5 rounded-lg transition-vimo">
            Sign In
          </Link>
        </header>

        {/* hero section */}
        <div className="flex flex-col items-center justify-center text-center max-w-screen-sm w-full py-32 px-4 md:px-0 text-white mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 tracking-tight">
            Vision in <span className="text-vimo-brand">Motion.</span>
          </h1>
          <p className="text-lg md:text-xl text-vimo-secondary mb-10">
            Unlimited movies, TV shows, and cinematic experiences.
          </p>

          <form
            className="flex flex-col md:flex-row gap-3 w-full md:w-11/12"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 py-3.5 px-5 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-vimo-muted focus:outline-none focus:border-vimo-brand/40 transition-vimo text-sm"
            />
            <button className="text-sm font-semibold text-white bg-vimo-brand hover:bg-vimo-brand-light py-3.5 px-7 rounded-lg flex justify-center items-center gap-2 transition-vimo whitespace-nowrap">
              Get Started <ChevronRight className="size-4" />
            </button>
          </form>
        </div>
      </div>

      {/* 1st section — TV */}
      <div className="py-20 px-8 bg-vimo-bg">
        <div className="flex max-w-6xl mx-auto items-center justify-between md:flex-row flex-col gap-12">
          <div className="flex-1 text-center md:text-left space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Enjoy on your <span className="text-vimo-brand">TV.</span>
            </h2>
            <p className="text-base md:text-lg text-vimo-secondary">
              Watch on Smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.
            </p>
          </div>
          <div className="flex-1 relative">
            <img src="/vimo-tv.png" alt="TV" className="mt-4 z-20 relative rounded-xl ring-1 ring-white/10 shadow-2xl" />
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-white/5" aria-hidden="true"></div>

      {/* 2nd section — Download */}
      <div className="py-20 px-8 bg-vimo-bg">
        <div className="flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col-reverse gap-12">
          <div className="flex-1">
            <div className="relative">
              <img src="/vimo-download.png" alt="Download" className="mt-4 rounded-xl ring-1 ring-white/10 shadow-2xl" />
              <div className="flex items-center gap-3 absolute bottom-5 left-1/2 -translate-x-1/2 bg-vimo-card/95 backdrop-blur-sm w-10/12 md:w-3/4 h-20 rounded-xl p-3 ring-1 ring-white/10">
                <div className="h-full aspect-square bg-vimo-brand/20 rounded flex items-center justify-center">
                  <Logo className="size-8" />
                </div>
                <div className="flex justify-between items-center w-full">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">Vimo Originals</span>
                    <span className="text-xs text-vimo-brand font-medium">Downloading...</span>
                  </div>
                  <img src="/download-icon.gif" alt="download" className="h-10 invert opacity-80" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 text-center md:text-left space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">
              Download & watch <span className="text-vimo-brand">offline.</span>
            </h2>
            <p className="text-base md:text-lg text-vimo-secondary">
              Save your favorites easily and always have something to watch.
            </p>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-white/5" aria-hidden="true"></div>

      {/* 3rd section — Everywhere */}
      <div className="py-20 px-8 bg-vimo-bg">
        <div className="flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col gap-12">
          <div className="flex-1 text-center md:text-left space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Watch <span className="text-vimo-brand">everywhere.</span>
            </h2>
            <p className="text-base md:text-lg text-vimo-secondary">
              Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.
            </p>
          </div>
          <div className="flex-1 relative">
            <img src="/vimo-devices.png" alt="Devices" className="mt-4 z-20 relative rounded-xl shadow-2xl" />
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-white/5" aria-hidden="true"></div>

      {/* 4th section — Kids */}
      <div className="py-20 px-8 bg-vimo-bg">
        <div className="flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col-reverse gap-12">
          <div className="flex-1 relative">
            <img src="/vimo-kids.png" alt="Kids" className="mt-4 rounded-xl shadow-2xl" />
          </div>
          <div className="flex-1 text-center md:text-left space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Create profiles for <span className="text-vimo-brand">kids.</span>
            </h2>
            <p className="text-base md:text-lg text-vimo-secondary">
              Send kids on adventures with their favorite characters in a space made just for them — free with your membership.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guest;
