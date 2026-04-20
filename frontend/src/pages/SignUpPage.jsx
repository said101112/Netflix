import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader, Mail, User, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

import Logo from '../components/SiteLogo';
import Input from '../components/Input';
import MotionDiv from '../components/MotionDiv';
import MotionButton from '../components/MotionButton';
import PasswordStrengthMeter from '../components/PasswordStrengthMeter';
import { useAuthStore } from '../store/auth.store.js';

const SignUpPage = () => {
  const { searchParams } = new URL(document.location);
  const userEmail = searchParams.get('email');

  const [form, setForm] = useState({
    email: userEmail || '',
    username: '',
    password: '',
  });

  const { isSigningUp, signup, error, setError } = useAuthStore();

  useEffect(() => setError(), [setError]);
  const navigate = useNavigate();

  const handleOnChange = (e) => {
    setError();
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  async function handleSignUp() {
    try {
      const { email, username, password } = form;
      await signup({ username, email, password });
      navigate('/verify/email');
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    toast.promise(handleSignUp(), {
      loading: 'Signing up...',
      success: <b>Signup successful!</b>,
      error: <b>Signup failed</b>,
    });
  };

  return (
    <div className="w-full h-full min-h-screen hero-bg">
      <header className="max-w-6xl mx-auto flex items-center justify-between p-6">
        <Logo />
      </header>
      <MotionDiv className="flex items-center justify-center mt-8 mx-3">
        <div className="w-full max-w-sm px-8 py-10 space-y-6 bg-vimo-card/80 backdrop-blur-sm rounded-xl ring-1 ring-white/5 mb-12">
          <h1 className="text-white text-2xl font-bold">Sign Up</h1>
          <form className="space-y-4" onSubmit={handleOnSubmit}>
            <Input
              icon={Mail}
              type="email"
              name="email"
              placeholder="Enter your email"
              autoFocus={true}
              autoComplete="on"
              value={form.email}
              onChange={handleOnChange}
            />
            <Input
              icon={User}
              type="text"
              name="username"
              placeholder="Username"
              autoComplete="on"
              onChange={handleOnChange}
            />
            <Input icon={Lock} type="password" name="password" placeholder="Password" onChange={handleOnChange} />
            {error && <p className="text-vimo-accent text-sm">{error}</p>}
            <PasswordStrengthMeter password={form.password} />
            <MotionButton type="submit" disabled={isSigningUp}>
              {isSigningUp ? <Loader className="size-5 animate-spin mx-auto" /> : 'Sign Up'}
            </MotionButton>
          </form>
          <div className="text-center text-sm text-vimo-secondary">
            Already a member?{' '}
            <Link to="/login" className="text-white hover:underline font-medium">
              Sign in
            </Link>
            <div className="mt-2">
              <Link to="/forgot/password" className="text-xs text-vimo-secondary hover:text-white transition-vimo">
                Forgot password?
              </Link>
            </div>
          </div>
        </div>
      </MotionDiv>
    </div>
  );
};

export default SignUpPage;
