import React from "react";
import { Button } from "./Button";
// import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {

  return (
    <section
      id="home"
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Warm Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#FEFCF8] to-[#FAF7F2] opacity-60"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E59A1F] opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8B1E1E] opacity-5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#8B1E1E] leading-tight">
              Authentic eCatering Service
            </h1>
            <p className="text-lg text-[#5C3A21] leading-relaxed">
              Officially affiliated with IRCTC, serving hygienic and quality
              meals for railway passengers, also available on Swiggy & Zomato.
            </p>
            <div className="pt-4 flex gap-4">
              <Button variant="primary">
                <a
                  href="https://wa.me/919278000399?text=Hello%20I%20want%20to%20order"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Order Now
                </a>
              </Button>
              <Button variant="secondary">Learn More</Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img src="/images/food3_img.jpg" />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#E59A1F] rounded-2xl opacity-30 -z-10"></div>
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#8B1E1E] rounded-full opacity-20 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
