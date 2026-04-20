import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Loader, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

import Logo from '../components/SiteLogo';
import Input from '../components/Input';
import MotionDiv from '../components/MotionDiv';
import MotionButton from '../components/MotionButton';
import { useAuthStore } from '../store/auth.store.js';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { isLoading, forgotPassword } = useAuthStore();

  const sendLink = async () => {
    try {
      await forgotPassword(email);
      setIsSubmitted(true);
    } catch (error) {
      console.log(error.message);
      throw error;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.promise(sendLink(), {
      loading: 'Sending...',
      success: <b>Reset link sent!</b>,
      error: <b>User not found!</b>,
    });
  };

  return (
    <div className="w-full h-full min-h-screen hero-bg">
      <header className="max-w-6xl mx-auto flex items-center justify-between p-6">
        <Logo />
      </header>
      <MotionDiv className="flex flex-col items-center justify-center mt-8 mx-3">
        <div className="w-full max-w-sm px-8 py-10 space-y-6 bg-vimo-card/80 backdrop-blur-sm rounded-xl ring-1 ring-white/5">
          <h1 className="text-white text-2xl font-bold text-center">Forgot Password</h1>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit}>
              <p className="text-vimo-secondary mb-6 text-center text-xs leading-5">
                Enter your email address and we&apos;ll send you a link to reset your password.
              </p>
              <Input
                icon={Mail}
                type="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="on"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <MotionButton type="submit" disabled={isLoading || isSubmitted}>
                {isLoading ? <Loader className="size-5 animate-spin mx-auto" /> : 'Send Reset Link'}
              </MotionButton>
            </form>
          ) : (
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="w-14 h-14 bg-vimo-brand rounded-xl flex items-center justify-center mx-auto mb-4"
              >
                <Mail className="h-7 w-7 text-white" />
              </motion.div>
              <p className="text-vimo-secondary mb-6 text-center text-xs leading-5">
                If an account exists for <b className="text-white">{email}</b>, you will receive a password reset link shortly.
              </p>
            </div>
          )}
          <div className="text-center">
            <Link
              to={'/login'}
              className="text-xs text-vimo-secondary hover:text-white transition-vimo inline-flex items-center"
            >
              <ArrowLeft className="h-3.5 w-3.5 mr-1.5" /> Back to Login
            </Link>
          </div>
        </div>
      </MotionDiv>
    </div>
  );
};
export default ForgotPasswordPage;
