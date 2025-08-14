'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl shadow-sm border-b border-slate-200/30 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-black text-slate-900 hover:opacity-90 transition-opacity">
              DUV <span className="text-blue-600">DAO</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#features" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
                Features
              </a>
              <a href="#how-it-works" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
                How It Works
              </a>
              <a href="#community" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
                Community
              </a>
              <Link href="/docs" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200">
                Docs
              </Link>
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link href="/dashboard" className="inline-block">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-xl transition-all duration-200 transform hover:scale-105">
                Launch App
              </button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:text-blue-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/70 backdrop-blur-xl border-t border-slate-200/30">
            <a href="#features" className="block px-3 py-2 text-slate-700 hover:text-blue-600 font-medium">
              Features
            </a>
            <a href="#how-it-works" className="block px-3 py-2 text-slate-700 hover:text-blue-600 font-medium">
              How It Works
            </a>
            <a href="#community" className="block px-3 py-2 text-slate-700 hover:text-blue-600 font-medium">
              Community
            </a>
            <Link href="/docs" className="block px-3 py-2 text-slate-700 hover:text-blue-600 font-medium">
              Docs
            </Link>
            <div className="px-3 py-2">
              <Link href="/dashboard" className="block w-full">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl transition-colors duration-200">
                  Launch App
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
