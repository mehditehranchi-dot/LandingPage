"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-[#6C3FA5]">
            Giving Market
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-[#6C3FA5] transition-colors font-medium">
              Home
            </Link>
            <Link href="/how-it-works" className="text-gray-700 hover:text-[#6C3FA5] transition-colors font-medium">
              How It Works
            </Link>
            <Link href="/online-shopping" className="text-gray-700 hover:text-[#6C3FA5] transition-colors font-medium">
              Online Shopping
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 text-gray-700 hover:text-[#6C3FA5] font-medium" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/how-it-works" className="block py-2 text-gray-700 hover:text-[#6C3FA5] font-medium" onClick={() => setMenuOpen(false)}>
              How It Works
            </Link>
            <Link href="/online-shopping" className="block py-2 text-gray-700 hover:text-[#6C3FA5] font-medium" onClick={() => setMenuOpen(false)}>
              Online Shopping
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
