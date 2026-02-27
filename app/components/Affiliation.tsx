import React from 'react';
import { CheckCircle2, Shield, Award } from 'lucide-react';

export function Affiliation() {
  return (
    <section id="irctc-affiliation" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto">
        {/* Decorative line */}
        <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#8B1E1E] to-transparent mb-16"></div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#8B1E1E]">
              Proudly Affiliated with IRCTC
            </h2>
            <p className="text-lg text-[#5C3A21] leading-relaxed">
              This restaurant operates under IRCTC guidelines and ensures compliance with railway catering standards. 
              We maintain strict hygiene protocols and quality assurance processes.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-[#E59A1F] flex-shrink-0 mt-1" />
                <p className="text-[#2B2B2B]">Certified kitchen facilities meeting IRCTC standards</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-[#E59A1F] flex-shrink-0 mt-1" />
                <p className="text-[#2B2B2B]">Regular quality audits and inspections</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-[#E59A1F] flex-shrink-0 mt-1" />
                <p className="text-[#2B2B2B]">Authorized to serve railway passengers across platforms</p>
              </div>
            </div>
          </div>

          {/* Right - Badge Display */}
          <div className="flex justify-center">
            <div className="bg-white rounded-2xl p-12 shadow-xl border-2 border-[#E59A1F] hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden">
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E59A1F] opacity-5 rounded-full blur-2xl"></div>
              
              <div className="text-center space-y-6 relative z-10">
                <div className="flex justify-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-[#E59A1F] to-[#F4B400] rounded-full flex items-center justify-center shadow-lg">
                    <Shield className="w-16 h-16 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-[#8B1E1E]">IRCTC Affiliated</h3>
                  <p className="text-[#6B6B6B]">Certified Restaurant Partner</p>
                  <div className="flex justify-center space-x-2 pt-4">
                    <Award className="w-5 h-5 text-[#F4B400]" />
                    {/* <span className="text-sm font-semibold text-[#5C3A21]">License No: SWD-2026-DL-001</span> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom decorative line */}
        <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#8B1E1E] to-transparent mt-16"></div>
      </div>
    </section>
  );
}