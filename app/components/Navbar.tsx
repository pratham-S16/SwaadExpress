"use client";

import React, { useState } from 'react';
import { Menu, X, Train, Link } from 'lucide-react';
import { Button } from './Button';


export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = ['Home', 'About', 'Menu', 'IRCTC Affiliation', 'Contact'];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
         
          <div className="flex items-center">
             <img 
            src="/images/Logo_top.jpeg"
            alt="Swaad Express Logo"
            className="w-24 h-24 object-contain"
          />
            {/* <Train className="w-6 h-6 text-[#003366]" /> */}
            {/* <span className="text-xl font-bold text-[#003366]">Swaad Express</span> */}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-gray-700 hover:text-[#003366] transition-colors duration-200 font-medium"
              >
                {link}
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Button variant="primary">Order Now</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-gray-700 hover:text-[#003366] transition-colors duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
              <Button variant="primary" className="w-full">Order Now</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
