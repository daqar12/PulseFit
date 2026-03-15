"use client";
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-gray-100 overflow-hidden relative">
      {/* Decorative large text */}
      <div className="absolute -bottom-20 left-0 w-full select-none pointer-events-none opacity-[0.03]">
        <h1 className="text-[20vw] font-black tracking-tighter leading-none italic uppercase">PULSEFIT</h1>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
        <Link href="/" className="text-4xl md:text-6xl font-black tracking-tighter mb-12">
          PULSE<span className="text-blue-600">FIT</span>
        </Link>
        
        <div className="flex flex-wrap justify-center gap-10 mb-16 text-sm font-semibold text-gray-500">
          <Link href="#" className="hover:text-blue-600">Terms of Service</Link>
          <Link href="#" className="hover:text-blue-600">Privacy Policy</Link>
          <Link href="#" className="hover:text-blue-600">Cookie Policy</Link>
          <Link href="#" className="hover:text-blue-600">Help Center</Link>
        </div>

        <div className="flex flex-col md:flex-row justify-between w-full border-t border-gray-100 pt-10 text-xs font-bold text-gray-400 uppercase tracking-[0.2em] gap-6">
          <p>© 2025 PulseFit. All rights reserved.</p>
          <p>Designed with passion for peak performance</p>
        </div>
      </div>
    </footer>
  );
}
