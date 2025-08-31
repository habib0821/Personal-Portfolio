"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { LINKS, NAV_LINKS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Split links into left & right
  const leftLinks = NAV_LINKS.slice(0, 2);
  const rightLinks = NAV_LINKS.slice(2, 4);

  return (
    <div className="w-full h-[80px] fixed top-0 flex items-center justify-center z-50">
      {/* Faded Rounded Background */}
      <div className="hidden md:flex max-w-[950px] w-[90%] h-[65px] items-center justify-between px-8 
        rounded-full shadow-lg shadow-[#2A0E61]/50 
        bg-[rgba(3,0,20,0.45)] backdrop-blur-md border border-[rgba(112,66,248,0.25)]">
        
        {/* Left Links */}
        <div className="flex gap-8 text-gray-200">
          {leftLinks.map((link) => (
            <Link
              key={link.title}
              href={link.link}
              className="cursor-pointer hover:text-[rgb(112,66,248)] transition"
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Logo in Middle */}
        <Link href="#about-me" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Logo"
            width={55}
            height={55}
            draggable={false}
            className="cursor-pointer"
          />
          <div className="hidden md:flex font-bold ml-[8px] text-gray-300">
            Habib
          </div>
        </Link>

        {/* Right Links */}
        <div className="flex gap-8 text-gray-200">
          {rightLinks.map((link) => (
            <Link
              key={link.title}
              href={link.link}
              className="cursor-pointer hover:text-[rgb(112,66,248)] transition"
            >
              {link.title}
            </Link>
          ))}
          <Link
            href={LINKS.sourceCode}
            target="_blank"
            rel="noreferrer noopener"
            className="cursor-pointer hover:text-[rgb(112,66,248)] transition"
          >
            LinkedIn
          </Link>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 
        bg-[rgba(3,0,20,0.6)] backdrop-blur-md flex items-center justify-between px-5">
        
        {/* Logo Left (Mobile) */}
        <Link href="#about-me" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Logo"
            width={45}
            height={45}
            draggable={false}
            className="cursor-pointer"
          />
        </Link>

        {/* Hamburger Menu */}
        <button
          className="text-white focus:outline-none text-4xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-[#030014] p-5 flex flex-col items-center text-gray-300 md:hidden">
          <div className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
            <Link
              href={LINKS.sourceCode}
              target="_blank"
              rel="noreferrer noopener"
              className="cursor-pointer hover:text-[rgb(112,66,248)] transition text-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              LinkedIn
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
