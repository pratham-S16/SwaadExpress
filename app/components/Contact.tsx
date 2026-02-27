"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, User } from "lucide-react";
import { Button } from "./Button";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#8B1E1E] mb-4">
            Contact Us
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#8B1E1E] via-[#E59A1F] to-[#F4B400] mx-auto mb-6"></div>
          <p className="text-lg text-[#5C3A21]">We'd love to hear from you</p>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left - Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-[#8B1E1E] mb-6">
                Get in Touch
              </h3>
              <div className="space-y-6">
                {/* Owner Name */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#E59A1F] to-[#F4B400] bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-[#8B1E1E]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2B2B2B]">Owner</p>
                    <p className="text-[#6B6B6B]">Mr.S R</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#E59A1F] to-[#F4B400] bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#8B1E1E]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2B2B2B]">Phone</p>
                    <a
                      href="tel:+919278000399"
                      className="text-[#6B6B6B] hover:text-[#E59A1F] transition-colors"
                    >
                      +91 9278000399
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#E59A1F] to-[#F4B400] bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#8B1E1E]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2B2B2B]">Email</p>
                    <a
                      href="mailto:swaadexpresskanpur@gmail.com"
                      className="text-[#6B6B6B] hover:text-[#E59A1F] transition-colors"
                    >
                      swaadexpresskanpur@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#E59A1F] to-[#F4B400] bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#8B1E1E]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2B2B2B]">Address</p>
                    <p className="text-[#6B6B6B]">
                      PP no.23,24 Garden no. 06 Eidgah,Rail bazar, Mirpur cantt
                      <br />
                      Kanpur – 208004, India
                    </p>
                  </div>
                </div>
                {/* whatsapp */}
                <a href="https://wa.me/919278000399?text=Hello%20I%20want%20to%20order!">
                  <div className="flex cursor-pointer items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#E59A1F] to-[#F4B400] bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-[#8B1E1E]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#2B2B2B]">Whatsapp</p>
                      <p className="text-[#6B6B6B] hover:text-[#E59A1F] transition-colors">
                        Contact For any help or Assistant (Click here)
                      </p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-[#FAF7F2] rounded-2xl p-8 shadow-lg border border-[#E59A1F] border-opacity-20">
            <h3 className="text-2xl font-semibold text-[#8B1E1E] mb-6">
              Send us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-[#5C3A21] mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-[#E59A1F] focus:border-transparent outline-none transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#5C3A21] mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-[#E59A1F] focus:border-transparent outline-none transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[#5C3A21] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-[#E59A1F] focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Your message..."
                />
              </div>

              <Button type="submit" variant="primary" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
