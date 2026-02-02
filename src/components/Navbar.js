"use client"; // Required because interactions (onClick)

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[var(--jemima-green)] p-4 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo / Title */}
        <Link href="/" className="text-xl font-bold tracking-wide">
          🐾 Jemima Pet Rescue
        </Link>

        {/* Desktop Menu - Hidden on Mobile */}
        <div className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-gray-200">Home</Link>
          <Link href="/animals" className="hover:text-gray-200">Meet the Animals</Link>
          <Link href="/members" className="hover:text-gray-200 font-semibold text-yellow-300">Member's Area</Link>
          <Link href="/login" className="bg-white text-[var(--jemima-green)] px-4 py-1 rounded font-bold hover:bg-gray-100">
            Login
          </Link>
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden focus:outline-none"
          aria-label="Toggle menu"
        >
          {/* Simple SVG Icon for Menu */}
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown - Logic for "Mobile First" slide */}
      {isOpen && (
        <div className="md:hidden mt-2 flex flex-col space-y-2 pb-2">
          <Link href="/" className="block py-2 hover:bg-green-700 px-2 rounded">Home</Link>
          <Link href="/animals" className="block py-2 hover:bg-green-700 px-2 rounded">Meet the Animals</Link>
          <Link href="/members" className="block py-2 hover:bg-green-700 px-2 rounded text-yellow-300">Member's Area</Link>
          <Link href="/login" className="block py-2 hover:bg-green-700 px-2 rounded font-bold">Login</Link>
        </div>
      )}
    </nav>
  );
}