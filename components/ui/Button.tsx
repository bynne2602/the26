import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  icon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', icon = true, className = '', ...props }) => {
  const baseStyles = "group relative inline-flex items-center gap-2 px-8 py-4 overflow-hidden rounded-full transition-all duration-300";
  
  const variants = {
    primary: "bg-white text-black hover:bg-neutral-200",
    outline: "border border-white/20 text-white hover:bg-white/10 backdrop-blur-sm"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      <span className="relative z-10 font-medium tracking-wide flex items-center gap-2">
        {children}
        {icon && <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />}
      </span>
    </button>
  );
};