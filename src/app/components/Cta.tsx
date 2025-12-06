"use client";

import React from "react";

export default function Cta() {
  return (
    <section className="px-4 md:px-20 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="relative bg-black rounded-[32px] overflow-hidden min-h-[220px] md:min-h-[260px]">

          {/* LEFT CONTENT */}
          <div className="relative z-20 flex flex-col justify-center h-full p-6 md:p-10 lg:p-14 max-w-xl">
            <h2
              className="text-white font-anton font-normal leading-[100%] tracking-[0%] mb-6"
              style={{ fontSize: "56px" }}
            >
              Reserve Your Dream Car Today <br />
              and Feel Best Experience <br />
              Travel
            </h2>

            <button className="bg-[#FF5757] text-white px-6 py-2 rounded-full text-[14px] font-semibold shadow-md hover:bg-[#ff4040] transition">
              Let’s Drive with Us
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="absolute right-0 top-0 bottom-0 w-[96%] hidden md:block">
            <img
              src="/cta.png" // <-- Replace with your actual car image
              alt="Red Car"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </div>

          {/* DARK GRADIENT ON LEFT SIDE */}
        </div>
      </div>
    </section>
  );
}
