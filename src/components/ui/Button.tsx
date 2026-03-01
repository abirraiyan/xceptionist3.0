import React, { ReactNode } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

export default function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const baseStyles = "px-8 py-4 font-bold rounded-full transition-all duration-300 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-white text-charcoal hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)]",
    secondary: "bg-electric text-charcoal hover:bg-neon",
    outline: "border border-white/20 text-white hover:bg-white/10"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
