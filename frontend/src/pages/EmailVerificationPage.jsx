import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader } from 'lucide-react';
import toast from 'react-hot-toast';

import Logo from '../components/SiteLogo';
import MotionDiv from '../components/MotionDiv';
import MotionButton from '../components/MotionButton';
import { useAuthStore } from '../store/auth.store.js';

const EmailVerificationPage = () => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const { verifyEmail, error, setError, isLoading } = useAuthStore();

  const handleChange = (index, value) => {
    const newCode = [...code];

    if (value.length > 1) {
      const pastedCode = value.slice(0, 6).split('');
      for (let i = 0; i < 6; i++) {
        newCode[i] = pastedCode[i] || '';
      }
      setCode(newCode);

      const lastFilledIndex = newCode.findLastIndex((digit) => digit !== '');
      const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1 : 5;
      inputRefs.current[focusIndex].focus();
    } else {
      newCode[index] = value;
      setCode(newCode);

      if (value && index < 5) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const verificationCode = code.join('');
    if (!verificationCode || isNaN(verificationCode)) return toast.error('Invalid code.');
    try {
      await verifyEmail(verificationCode);
      navigate('/');
      toast.success('Email verified successfully!');
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  useEffect(() => {
    setError();
    if (code.every((digit) => digit !== '')) {
      handleSubmit(new Event('submit'));
    }
  }, [code, setError]);

  return (
    <div className="w-full h-full min-h-screen hero-bg">
      <header className="max-w-6xl mx-auto flex items-center justify-between p-6">
        <Logo />
      </header>
      <MotionDiv className="flex items-center justify-center mt-8 mx-3">
        <div className="w-full max-w-sm px-8 py-10 space-y-6 bg-vimo-card/80 backdrop-blur-sm rounded-xl ring-1 ring-white/5">
          <h1 className="text-white text-2xl font-bold">Verify Your Email</h1>
          <p className="text-vimo-secondary text-xs leading-5">
            Enter the 6-digit code sent to your email address.
          </p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-between gap-2">
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  name="code"
                  autoComplete="off"
                  maxLength="6"
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="size-11 text-center text-lg font-bold bg-vimo-surface text-white border border-vimo-border rounded-lg focus:border-vimo-brand focus:outline-none transition-vimo"
                />
              ))}
            </div>
            {error && <p className="text-vimo-accent text-sm">{error}</p>}
            <MotionButton type="submit" disabled={isLoading || code.some((digit) => !digit)}>
              {isLoading ? <Loader className="size-5 animate-spin mx-auto" /> : 'Verify Email'}
            </MotionButton>
          </form>
        </div>
      </MotionDiv>
    </div>
  );
};
export default EmailVerificationPage;
