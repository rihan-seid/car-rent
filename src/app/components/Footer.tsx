// app/components/Footer.tsx
"use client";
import React from "react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F5F5F5] pt-16 pb-8 px-8 md:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 mb-12">
          {/* Left - Newsletter */}
          <div className="max-w-md">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Don't Miss a Thing
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Subscribe to our newsletter for exclusive deals and updates.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter email address for newsletter ..."
                className="w-full py-4 px-6 pr-14 rounded-full border border-gray-300 bg-transparent text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-gray-400"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-600 hover:text-gray-900 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right - Links */}
          <div className="flex flex-wrap gap-12 md:gap-16">
            {/* Quick Link */}
            <div>
              <h3 className="font-bold text-base text-gray-900 mb-4">Quick Link</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">About us</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">Who we are</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">Contact Us</a></li>
              </ul>
            </div>

            {/* The Cars */}
            <div>
              <h3 className="font-bold text-base text-gray-900 mb-4">The Cars</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">How it works</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">Pick a car</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">FAQs</a></li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="font-bold text-base text-gray-900 mb-4">Social Media</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">Facebook</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">Instagram</a></li>
                <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition">Twitter</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom - Copyright & Scroll to Top */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mt-8">
          {/* Empty space on left for alignment */}
          <div className="max-w-md hidden lg:block"></div>
          
          {/* Copyright - aligned with right columns */}
          <div className="flex items-center justify-between lg:justify-end gap-8 w-full lg:w-auto">
            <p className="text-sm text-gray-500">
              Copyright © {new Date().getFullYear()} GoRentz. All rights reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-[#FF5757] flex items-center justify-center text-white hover:bg-[#ff4040] transition shadow-md flex-shrink-0"
              aria-label="Scroll to top"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

