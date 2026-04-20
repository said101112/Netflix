import React from 'react';

const Button = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={`text-white text-sm py-2.5 px-5 rounded-lg transition-vimo font-medium flex items-center justify-center gap-2 bg-vimo-surface border border-vimo-border hover:border-white/15 hover:bg-vimo-hover ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
