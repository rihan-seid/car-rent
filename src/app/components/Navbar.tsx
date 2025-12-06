"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="w-full h-[70px] flex items-center justify-between mt-2 relative"
      style={{ paddingLeft: "50px", paddingRight: "50px" }}
    >
      {/* LOGO */}
      <div className="flex items-center">
        <Image
          src="/logo.png"
          alt="GoRentz Logo"
          width={124}
          height={70}
          className="object-contain"
        />
      </div>

      {/* DESKTOP NAV */}
      <nav className="hidden md:flex items-center gap-14">
        <Link
          href="/"
          className="font-generalSans font-normal text-[20px] leading-[100%] tracking-[0] text-[#3F3F3F]"
        >
          Home
        </Link>

        <Link
          href="/cars"
          className="font-generalSans font-normal text-[20px] leading-[100%] tracking-[0] text-[#3F3F3F]"
        >
          Cars
        </Link>

        <Link
          href="/about"
          className="font-generalSans font-normal text-[20px] leading-[100%] tracking-[0] text-[#3F3F3F]"
        >
          About
        </Link>

        <Link
          href="/contact"
          className="font-generalSans font-normal text-[20px] leading-[100%] tracking-[0] text-[#3F3F3F]"
        >
          Contact Us
        </Link>
      </nav>

      {/* DESKTOP BUTTON */}
      <button className="hidden md:block w-[130px] h-[46px] bg-[#FF6C6C] text-white font-generalSans font-semibold rounded-full">
        Contact Us
      </button>

      {/* MOBILE MENU BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden flex flex-col gap-1"
      >
        <span className="w-6 h-[3px] bg-black rounded"></span>
        <span className="w-6 h-[3px] bg-black rounded"></span>
        <span className="w-6 h-[3px] bg-black rounded"></span>
      </button>

      {/* MOBILE MENU */}
      {open && (
        <div className="absolute top-[70px] left-0 w-full bg-white shadow-md px-8 py-6 md:hidden z-50">
          <div className="flex flex-col gap-6">
            <Link
              href="/"
              className="font-generalSans font-normal text-[20px] leading-[100%] tracking-[0] text-[#3F3F3F]"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/cars"
              className="font-generalSans font-normal text-[20px] leading-[100%] tracking-[0] text-[#3F3F3F]"
              onClick={() => setOpen(false)}
            >
              Cars
            </Link>

            <Link
              href="/about"
              className="font-generalSans font-normal text-[20px] leading-[100%] tracking-[0] text-[#3F3F3F]"
              onClick={() => setOpen(false)}
            >
              About
            </Link>

            <Link
              href="/contact"
              className="font-generalSans font-normal text-[20px] leading-[100%] tracking-[0] text-[#3F3F3F]"
              onClick={() => setOpen(false)}
            >
              Contact Us
            </Link>

            <button className="w-full h-[46px] bg-[#FF6C6C] text-white font-generalSans font-semibold rounded-full">
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
