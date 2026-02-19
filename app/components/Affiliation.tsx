"use client";
import React from 'react';
import { CheckCircle2, Shield, Award } from 'lucide-react';

export function Affiliation() {
  return (
    <section id="irctc-affiliation" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Proudly Affiliated with IRCTC
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              This restaurant operates under IRCTC guidelines and ensures compliance with railway catering standards. 
              We maintain strict hygiene protocols and quality assurance processes.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">Certified kitchen facilities meeting IRCTC standards</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">Regular quality audits and inspections</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <p className="text-gray-700">Authorized to serve railway passengers across platforms</p>
              </div>
            </div>
          </div>

          {/* Right - Badge Display */}
          <div className="flex justify-center">
            <div className="bg-white rounded-2xl p-12 shadow-xl border-2 border-gray-200 hover:shadow-2xl transition-shadow duration-300">
              <div className="text-center space-y-6">
                <div className="flex justify-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-[#003366] to-[#0055aa] rounded-full flex items-center justify-center">
                    <Shield className="w-16 h-16 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-[#003366]">IRCTC Affiliated</h3>
                  <p className="text-gray-600">Certified Restaurant Partner</p>
                  <div className="flex justify-center space-x-2 pt-4">
                    <Award className="w-5 h-5 text-yellow-500" />
                    <span className="text-sm font-semibold text-gray-700">License No: RBE-2026-DL-001</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
