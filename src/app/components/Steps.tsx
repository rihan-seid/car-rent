"use client";
import React from "react";
import Image from "next/image";

export default function Steps() {
  return (
    <section className="relative px-8 md:px-20 py-20 bg-gray-50 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm text-gray-500 tracking-widest uppercase mb-3 font-medium">How It Works</p>
          <h2 className="text-3xl font-extrabold">Simple Steps to Get the Car</h2>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          {/* Content wrapper with watermark */}
          <div className="relative">
            {/* Watermark - positioned behind Select/Drive text */}
            <div className="absolute inset-x-0 -top-4 flex items-center justify-center pointer-events-none select-none h-[160px]">
              <span className="text-[120px] lg:text-[160px] font-black whitespace-nowrap text-[#E8E0DC]" style={{ letterSpacing: '0.05em' }}>
                GO RENTZ
              </span>
            </div>

            {/* Top Row - overlays watermark */}
            <div className="relative z-10 flex justify-between items-start">
              {/* Select */}
              <div className="flex items-start gap-4">
                <div className="w-[68px] h-[68px] bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-700">
                  <div className="relative w-8 h-8">
                    <Image 
                      src="/Icon-11.png" 
                      alt="Select Icon" 
                      fill
                      className="object-contain"
                      sizes="32px"
                    />
                  </div>
                </div>
                <div className="pt-1">
                  <h3 className="font-extrabold text-lg mb-1">Select</h3>
                  <p className="text-sm text-gray-600 leading-relaxed max-w-[140px]">Choose your desired car from our fleet.</p>
                </div>
              </div>
              {/* Drive */}
              <div className="flex items-start gap-4 flex-row-reverse text-right">
                <div className="w-[68px] h-[68px] bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-700">
                  <div className="relative w-8 h-8">
                    <Image 
                      src="/Icon-11.png" 
                      alt="Drive Icon" 
                      fill
                      className="object-contain"
                      sizes="32px"
                    />
                  </div>
                </div>
                <div className="pt-1">
                  <h3 className="font-extrabold text-lg mb-1">Drive</h3>
                  <p className="text-sm text-gray-600 leading-relaxed max-w-[140px]">Pick up your car and hit the road.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar - Full Width, centered with uniform spacing */}
          <div className="flex items-center w-full mt-20 mb-20">
            <div className="w-3 h-3 rounded-full bg-gray-300 border-2 border-gray-400 flex-shrink-0" />
            <div className="flex-1 border-t-2 border-dashed border-gray-300" />
            <div className="w-3 h-3 rounded-full bg-[#FF5757] flex-shrink-0" />
            <div className="flex-1 border-t-2 border-dashed border-gray-300" />
            <div className="w-3 h-3 rounded-full bg-gray-300 border-2 border-gray-400 flex-shrink-0" />
            <div className="flex-1 border-t-2 border-dashed border-gray-300" />
            <div className="w-3 h-3 rounded-full bg-gray-300 border-2 border-gray-400 flex-shrink-0" />
          </div>

          {/* Bottom Row */}
          <div className="flex justify-between items-start px-16">
            {/* Book */}
            <div className="flex items-start gap-4">
              <div className="w-[68px] h-[68px] bg-[#FF5757] rounded-2xl shadow-md flex items-center justify-center text-white">
                <div className="relative w-8 h-8">
                  <Image 
                    src="/Icon-10.png" 
                    alt="Book Icon" 
                    fill
                    className="object-contain"
                    sizes="32px"
                  />
                </div>
              </div>
              <div className="pt-1">
                <h3 className="font-extrabold text-lg mb-1">Book</h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-[140px]">Reserve your car online or through our app.</p>
              </div>
            </div>
            {/* Return */}
            <div className="flex items-start gap-4 flex-row-reverse text-right">
              <div className="w-[68px] h-[68px] bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-700">
                <div className="relative w-8 h-8">
                  <Image 
                    src="/Icon-6.png" 
                    alt="Return Icon" 
                    fill
                    className="object-contain"
                    sizes="32px"
                  />
                </div>
              </div>
              <div className="pt-1">
                <h3 className="font-extrabold text-lg mb-1">Return</h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-[140px]">Bring the car back at the end of your rental period.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tablet Layout */}
        <div className="hidden md:block lg:hidden">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-start gap-3">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-700">
                <div className="relative w-7 h-7">
                  <Image 
                    src="/Icon-6.png" 
                    alt="Select Icon" 
                    fill
                    className="object-contain"
                    sizes="28px"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-lg mb-1">Select</h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-[120px]">Choose your desired car from our fleet.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 flex-row-reverse text-right">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-700">
                <div className="relative w-7 h-7">
                  <Image 
                    src="/Icon-12.png" 
                    alt="Drive Icon" 
                    fill
                    className="object-contain"
                    sizes="28px"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-lg mb-1">Drive</h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-[120px]">Pick up your car and hit the road.</p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center w-full py-8">
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300 border-2 border-gray-400" />
            <div className="flex-1 border-t-2 border-dashed border-gray-300" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5757]" />
            <div className="flex-1 border-t-2 border-dashed border-gray-300" />
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300 border-2 border-gray-400" />
            <div className="flex-1 border-t-2 border-dashed border-gray-300" />
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300 border-2 border-gray-400" />
          </div>

          <div className="flex justify-between items-start mt-6">
            <div className="flex items-start gap-3">
              <div className="w-14 h-14 bg-[#FF5757] rounded-xl shadow-md flex items-center justify-center text-white">
                <div className="relative w-7 h-7">
                  <Image 
                    src="/Icon-6.png" 
                    alt="Book Icon" 
                    fill
                    className="object-contain"
                    sizes="28px"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-lg mb-1">Book</h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-[120px]">Reserve your car online or through our app.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 flex-row-reverse text-right">
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-700">
                <div className="relative w-7 h-7">
                  <Image 
                    src="/Icon-6.png" 
                    alt="Return Icon" 
                    fill
                    className="object-contain"
                    sizes="28px"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-lg mb-1">Return</h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-[120px]">Bring the car back at the end of your rental period.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-700 flex-shrink-0">
              <div className="relative w-7 h-7">
                <Image 
                  src="/Icon-6.png" 
                  alt="Select Icon" 
                  fill
                  className="object-contain"
                  sizes="28px"
                />
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-lg mb-1">Select</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Choose your desired car from our fleet.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-[#FF5757] rounded-xl shadow-md flex items-center justify-center text-white flex-shrink-0">
              <div className="relative w-7 h-7">
                <Image 
                  src="/Icon-6.png" 
                  alt="Book Icon" 
                  fill
                  className="object-contain"
                  sizes="28px"
                />
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-lg mb-1">Book</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Reserve your car online or through our app.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-700 flex-shrink-0">
              <div className="relative w-7 h-7">
                <Image 
                  src="/Icon-6.png" 
                  alt="Drive Icon" 
                  fill
                  className="object-contain"
                  sizes="28px"
                />
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-lg mb-1">Drive</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Pick up your car and hit the road.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-700 flex-shrink-0">
              <div className="relative w-7 h-7">
                <Image 
                  src="/Icon-6.png" 
                  alt="Return Icon" 
                  fill
                  className="object-contain"
                  sizes="28px"
                />
              </div>
            </div>
            <div>
              <h3 className="font-extrabold text-lg mb-1">Return</h3>
              <p className="text-sm text-gray-600 leading-relaxed">Bring the car back at the end of your rental period.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}