import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader, Lock, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

import Logo from '../components/SiteLogo';
import Input from '../components/Input';
import MotionDiv from '../components/MotionDiv';
import MotionButton from '../components/MotionButton';
import { useAuthStore } from '../store/auth.store.js';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const { isLoggingIn, login, error, setError } = useAuthStore();

  useEffect(() => setError(), [setError]);

  const handleOnChange = (e) => {
    setError();
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();
    const { email, password } = form;
    toast.promise(login({ email, password }), {
      loading: 'Logging In...',
      success: <b>Logged in successfully!</b>,
      error: <b>Failed to login</b>,
    });
  };

  return (
    <div className="w-full h-full min-h-screen hero-bg">
      <header className="max-w-6xl mx-auto flex items-center justify-between p-6">
        <Logo />
      </header>
      <MotionDiv className="flex items-center justify-center mt-8 mx-3">
        <div className="w-full max-w-sm px-8 py-10 space-y-6 bg-vimo-card/80 backdrop-blur-sm rounded-xl ring-1 ring-white/5">
          <h1 className="text-white text-2xl font-bold">Sign In</h1>
          <form className="space-y-4" onSubmit={handleOnSubmit}>
            <Input
              icon={Mail}
              type="email"
              name="email"
              placeholder="Enter your email"
              autoFocus={true}
              autoComplete="on"
              onChange={handleOnChange}
            />
            <Input icon={Lock} type="password" name="password" placeholder="Password" onChange={handleOnChange} />
            <div>
              <Link to="/forgot/password" className="text-xs text-vimo-secondary hover:text-white transition-vimo">
                Forgot password?
              </Link>
            </div>
            {error && <p className="text-vimo-accent text-sm">{error}</p>}
            <MotionButton type="submit" disabled={isLoggingIn}>
              {isLoggingIn ? <Loader className="size-5 animate-spin mx-auto" /> : 'Sign In'}
            </MotionButton>
          </form>
          <div className="text-center text-sm text-vimo-secondary">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-white hover:underline font-medium">
              Sign up
            </Link>
          </div>
        </div>
      </MotionDiv>
    </div>
  );
};

export default LoginPage;
