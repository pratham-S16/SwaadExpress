import React from 'react';
import { Utensils, Facebook, Instagram, Twitter, Linkedin, Hamburger } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'IRCTC Affiliation', href: '#irctc-affiliation' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="bg-[#330d0d] text-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-[#F4B400] rounded-lg flex items-center justify-center">
                 <img src="/images/logo_top.jpeg" alt="Swaad Express Logo" className="w-10 h-10 " />
              </div>
              <span className="text-xl font-bold text-white">Swaad Express</span>
            </div>
            <p className="text-sm leading-relaxed text-[#FAF7F2] opacity-90">
              Your trusted IRCTC-affiliated restaurant, serving quality meals with authentic flavors 
              and strict hygiene standards. Available in Kanpur Central, Govindpur and Anwarganj Station.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-[#E59A1F] transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/swaadexpresskanpur?igsh=NXo2a2RwbmxvOGM5"
                className="w-10 h-10 bg-[#6B1515] rounded-lg flex items-center justify-center hover:bg-[#E59A1F] transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-[#F4B400]" />
              </a>
              <a
                href="https://www.instagram.com/swaadexpresskanpur?igsh=NXo2a2RwbmxvOGM5"
                className="w-10 h-10 bg-[#6B1515] rounded-lg flex items-center justify-center hover:bg-[#E59A1F] transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-[#F4B400]" />
              </a>
              <a
                href="https://www.instagram.com/swaadexpresskanpur?igsh=NXo2a2RwbmxvOGM5"
                className="w-10 h-10 bg-[#6B1515] rounded-lg flex items-center justify-center hover:bg-[#E59A1F] transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-[#F4B400]" />
              </a>
            </div>
            <h3 className="text-white font-semibold mb-4 mt-4">Order On</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.swiggy.com/direct/brand/378471?source=swiggy-direct&subSource=google"
                className="w-16 h-16 bg-[#6B1515] rounded-lg flex items-center justify-center hover:bg-[#E59A1F] transition-colors duration-200"
                aria-label="Swiggy"
              >
                <h4>Swiggy</h4>
              </a>
               <a
                href="https://zomato.onelink.me/xqzv/r8liz3ud"
                className="w-16 h-16 bg-[#6B1515] rounded-lg flex items-center justify-center hover:bg-[#E59A1F] transition-colors duration-200"
                aria-label="zomato"
              >
                <h4>Zomato</h4>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#6B1515] pt-8 text-center">
          <p className="text-sm text-[#FAF7F2] opacity-90">
            © {currentYear} Swaad Express. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}