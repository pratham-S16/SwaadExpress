"use client";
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
    primary: 'bg-[#003366] text-white hover:bg-[#004488] shadow-md hover:shadow-lg',
    secondary: 'bg-white text-[#003366] border-2 border-[#003366] hover:bg-gray-50'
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
