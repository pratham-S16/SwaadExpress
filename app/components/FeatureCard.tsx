import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 text-center border-t-4 border-[#8B1E1E] hover:bg-[#FAF7F2]">
      <div className="text-[#E59A1F] mb-4 flex justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-[#2B2B2B] mb-2">{title}</h3>
      {description && (
        <p className="text-[#6B6B6B] text-sm">{description}</p>
      )}
    </div>
  );
}