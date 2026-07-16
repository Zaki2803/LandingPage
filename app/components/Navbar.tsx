"use client";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1e3a2f]/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          {/* Mobile: tampilkan nama PT */}
          <div className="md:hidden">
            <p className="text-white text-sm font-bold tracking-widest leading-tight">PT ADYA</p>
            <p className="text-[#c9a84c] text-[10px] tracking-widest">CULINARY VENTURES</p>
          </div>
          {/* Desktop: tampilkan logo + nama */}
          <div className="hidden md:flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="PT Adya Culinary Ventures"
              width={48}
              height={48}
              className="object-contain"
            />
            <div>
              <p className="text-white text-xs font-bold tracking-widest leading-tight">PT ADYA</p>
              <p className="text-[#c9a84c] text-[10px] tracking-widest">CULINARY VENTURES</p>
            </div>
          </div>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 text-sm text-white font-medium">
          <li><a href="#home" className="hover:text-[#c9a84c] transition-colors">Home</a></li>
          <li><a href="#about" className="hover:text-[#c9a84c] transition-colors">About</a></li>
          <li><a href="#services" className="hover:text-[#c9a84c] transition-colors">Services</a></li>
          <li><a href="#products" className="hover:text-[#c9a84c] transition-colors">Products</a></li>
          <li><a href="#gallery" className="hover:text-[#c9a84c] transition-colors">Gallery</a></li>
          <li><a href="#contact" className="hover:text-[#c9a84c] transition-colors">Contact</a></li>
        </ul>

        {/* CTA Button */}
        <a
          href="#contact"
          className="hidden md:inline-block bg-[#c9a84c] text-white text-sm font-semibold px-5 py-2 rounded hover:bg-[#b8963e] transition-colors"
        >
          Get in Touch
        </a>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1e3a2f] px-6 pb-4">
          <ul className="flex flex-col gap-3 text-sm text-white font-medium">
            <li><a href="#home" onClick={() => setMenuOpen(false)} className="hover:text-[#c9a84c]">Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-[#c9a84c]">About</a></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)} className="hover:text-[#c9a84c]">Services</a></li>
            <li><a href="#products" onClick={() => setMenuOpen(false)} className="hover:text-[#c9a84c]">Products</a></li>
            <li><a href="#gallery" onClick={() => setMenuOpen(false)} className="hover:text-[#c9a84c]">Gallery</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-[#c9a84c]">Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
