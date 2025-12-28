"use client"
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-3xl font-bold tracking-tighter text-white">SIRANCE</Link>
        <div className="hidden md:flex space-x-8 text-xs tracking-widest text-gray-400">
          <Link href="/" className="hover:text-white transition">HOME</Link>
          <Link href="#shop" className="hover:text-white transition">SHOP</Link>
          <Link href="/admin" className="hover:text-white transition">ADMIN</Link>
        </div>
        <div className="flex items-center space-x-4">
          <button className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}