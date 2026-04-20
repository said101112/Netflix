import { motion } from 'framer-motion';

const MotionButton = ({ disabled = false, children, ...props }) => {
  return (
    <motion.button
      {...props}
      disabled={disabled}
      className={`mt-5 w-full py-3.5 ${disabled ? 'bg-white/5 opacity-40 cursor-not-allowed' : 'bg-vimo-brand hover:bg-vimo-brand-light active:bg-vimo-brand-dark'} text-white font-semibold rounded-lg transition-vimo focus:outline-none focus:ring-2 focus:ring-vimo-brand/40 focus:ring-offset-2 focus:ring-offset-vimo-bg`}
      whileHover={disabled ? {} : { scale: 1.01 }}
      whileTap={disabled ? {} : { scale: 0.99 }}
    >
      {children}
    </motion.button>
  );
};

export default MotionButton;
