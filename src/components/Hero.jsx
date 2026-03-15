"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Twitter, Instagram, Facebook, Youtube, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-blue-50/50 rounded-bl-full -z-10" />
      <div className="absolute top-40 left-10 w-24 h-24 circular-pattern opacity-30 -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight mb-8"
          >
            Perfect Fitness Path <br />
            With <span className="text-blue-600">PulseFit</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed"
          >
            Unlock your full potential with personalized training programs designed to help you reach your fitness goals.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4 items-center mb-12"
          >
            <button className="btn-primary flex items-center gap-2">
              Get Started <ArrowRight size={18} />
            </button>
            <button className="btn-secondary">
              Join Our Community
            </button>
          </motion.div>

          {/* Social Icons */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex gap-6 text-gray-400 mb-16"
          >
            <a href="#" className="hover:text-blue-600 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-pink-600 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-blue-700 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-red-600 transition-colors"><Youtube size={20} /></a>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
            <div>
              <p className="text-3xl font-bold text-gray-900">500k+</p>
              <p className="text-sm text-gray-500">Personalized programs delivered</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">10k+</p>
              <p className="text-sm text-gray-500">Active members achieving results</p>
            </div>
          </div>
        </div>

        {/* Right Content - Image & UI Elements */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl"
          >
            <Image 
              src="/images/hero.png" 
              alt="Athletic Woman Training" 
              width={600} 
              height={800}
              className="w-full h-auto object-cover"
              priority
            />
          </motion.div>

          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 glass-card p-6 w-48 hidden xl:block z-20"
          >
            <p className="text-xs font-bold text-gray-400 mb-2">Weekly Overview</p>
            <div className="flex items-end gap-1.5 h-16">
              {[40, 70, 45, 90, 60, 80].map((h, i) => (
                <div key={i} className="flex-1 bg-blue-500 rounded-sm" style={{ height: `${h}%` }} />
              ))}
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 -left-20 glass-card p-5 w-56 hidden xl:block z-20"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <div className="relative">
                  <div className="absolute inset-0 animate-ping bg-blue-400 rounded-full opacity-75"></div>
                  <div className="relative bg-blue-600 w-3 h-3 rounded-full"></div>
                </div>
              </div>
              <div>
                <p className="text-sm font-bold">Progress</p>
                <p className="text-xs text-gray-500">85% Goal Reached</p>
              </div>
            </div>
          </motion.div>

          {/* Activity nodes decoration */}
          <div className="absolute inset-0 z-20 pointer-events-none">
             {/* Simulating body joint markers */}
             <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-blue-400 rounded-full ring-4 ring-blue-400/20" />
             <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-blue-400 rounded-full ring-4 ring-blue-400/20" />
             <div className="absolute bottom-1/4 left-1/2 w-3 h-3 bg-blue-400 rounded-full ring-4 ring-blue-400/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
