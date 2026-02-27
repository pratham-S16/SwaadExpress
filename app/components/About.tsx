import React from 'react';
import { UtensilsCrossed, Train, Clock } from 'lucide-react';
import { FeatureCard } from './FeatureCard';

export function About() {
  const features = [
    {
      icon: <UtensilsCrossed className="w-12 h-12" />,
      title: 'Hygienic Kitchen',
      description: 'Maintained to the highest standards of cleanliness and food safety'
    },
    {
      icon: <Train className="w-12 h-12" />,
      title: 'IRCTC Certified',
      description: 'Officially recognized and compliant with railway catering standards'
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: 'On-Time Delivery',
      description: 'Fast and reliable service for railway passengers and local customers'
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#8B1E1E] mb-4">About Us</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#8B1E1E] via-[#E59A1F] to-[#F4B400] mx-auto mb-6"></div>
          <p className="text-lg text-[#5C3A21] max-w-3xl mx-auto leading-relaxed">
            SWAAD Express is an IRCTC-affiliated restaurant offering fresh, hygienic, and affordable meals 
            for railway travelers and local customers. We focus on quality ingredients, timely service, 
            and authentic Indian flavors.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}