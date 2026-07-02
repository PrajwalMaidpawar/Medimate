'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HeartPulse, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 text-primary-700 hover:opacity-90 transition">
              <HeartPulse className="h-6.5 w-6.5 text-primary-600" />
              <span className="text-xl font-bold tracking-tight text-slate-900">MediMate</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#features" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition">Features</Link>
            <Link href="/#how-it-works" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition">How it Works</Link>
            <Link href="/#team" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition">Specialists</Link>
            <Link href="/#faq" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition">FAQ</Link>
            <Link 
              href="/app/sos" 
              className="text-sm font-semibold text-rose-600 hover:text-rose-700 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 rounded-lg transition"
            >
              Emergency SOS
            </Link>
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link 
              href="/app/dashboard" 
              className="text-sm font-medium text-slate-600 hover:text-primary-600 px-3 py-2 transition"
            >
              Portal Login
            </Link>
            <Link 
              href="/app/dashboard" 
              className="text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-lg transition shadow-sm hover:shadow"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-50 hover:text-slate-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-b border-slate-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3 py-2">
            <Link 
              href="/#features" 
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-slate-600 hover:text-primary-600 px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              Features
            </Link>
            <Link 
              href="/#how-it-works" 
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-slate-600 hover:text-primary-600 px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              How it Works
            </Link>
            <Link 
              href="/#team" 
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-slate-600 hover:text-primary-600 px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              Specialists
            </Link>
            <Link 
              href="/#faq" 
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-slate-600 hover:text-primary-600 px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              FAQ
            </Link>
            <Link 
              href="/app/sos" 
              onClick={() => setIsOpen(false)}
              className="block text-base font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 px-3 py-2 rounded-lg"
            >
              Emergency SOS
            </Link>
            <hr className="border-slate-100 my-1" />
            <div className="flex flex-col gap-2 pt-1">
              <Link 
                href="/app/dashboard" 
                onClick={() => setIsOpen(false)}
                className="text-center font-medium text-slate-600 hover:text-primary-600 py-2 border border-slate-150 rounded-lg hover:bg-slate-50"
              >
                Portal Login
              </Link>
              <Link 
                href="/app/dashboard" 
                onClick={() => setIsOpen(false)}
                className="text-center font-semibold text-white bg-primary-600 hover:bg-primary-700 py-2 rounded-lg"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
