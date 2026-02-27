import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  type = 'button',
  className = ''
}: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:transform hover:scale-105';
  
  const variantStyles = {
    primary: 'bg-[#8B1E1E] text-white hover:bg-[#6B1515] shadow-md hover:shadow-lg',
    secondary: 'bg-transparent text-[#E59A1F] border-2 border-[#E59A1F] hover:bg-[#E59A1F] hover:text-white'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}