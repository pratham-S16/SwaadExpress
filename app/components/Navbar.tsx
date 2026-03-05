"use client";
import React, { useState } from "react";
import { Menu, X, Utensils } from "lucide-react";
import { Button } from "./Button";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = ["Home", "About", "Menu", "IRCTC Affiliation", "Contact"];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img
              src="/images/Logo_top.jpeg"
              alt="Swaad Express Logo"
              className="w-28 h-16 "
            />
            {/* <span className="text-xl font-bold text-[#8B1E1E]">Swaad Express</span> */}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-[#5C3A21] hover:text-[#E59A1F] transition-colors duration-200 font-medium"
              >
                {link}
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
              {/* <Button variant="primary" className="w-full">
                <a
                  href="https://wa.me/919278000399?text=Hello%20I%20want%20to%20order"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Order Now
                </a>
              </Button> */}
              
                <div className=" flex space-x-4 items-center justify-center">
                  <p>Order on:</p>
              <a
                href="https://www.swiggy.com/direct/brand/378471?source=swiggy-direct&subSource=google"
                className="w-14 h-14 bg-[#6B1515] rounded-full flex items-center justify-center  hover:bg-[#E59A1F] transition-colors duration-200 text-white text-sm font-semibold"
                aria-label="Swiggy"
              >
                <h4>Swiggy</h4>
              </a>
               <a
                href="https://zomato.onelink.me/xqzv/r8liz3ud"
                className="w-14 h-14 bg-[#6B1515] rounded-full flex items-center justify-center  hover:bg-[#E59A1F] transition-colors duration-200 text-white text-sm font-semibold"
                aria-label="zomato"
              >
                <h4>Zomato</h4>
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#5C3A21]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#FAF7F2]">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-[#5C3A21] hover:text-[#E59A1F] transition-colors duration-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
             <div className=" flex space-x-4 items-center justify-center">
                  <p>Order on:</p>
              <a
                href="https://www.swiggy.com/direct/brand/378471?source=swiggy-direct&subSource=google"
                className="w-14 h-14 bg-[#6B1515] rounded-full flex items-center justify-center  hover:bg-[#E59A1F] transition-colors duration-200 text-white text-sm font-semibold"
                aria-label="Swiggy"
              >
                <h4>Swiggy</h4>
              </a>
               <a
                href="https://zomato.onelink.me/xqzv/r8liz3ud"
                className="w-14 h-14 bg-[#6B1515] rounded-full flex items-center justify-center  hover:bg-[#E59A1F] transition-colors duration-200 text-white text-sm font-semibold"
                aria-label="zomato"
              >
                <h4>Zomato</h4>
              </a>
            </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
