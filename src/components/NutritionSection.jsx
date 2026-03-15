"use client";
import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

export default function NutritionSection() {
  const [diet, setDiet] = useState('non-vegan');

  return (
    <section className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Content */}
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold mb-8 leading-tight"
          >
            Fuel your body with <br />
            <span className="text-gray-400 italic font-normal">balanced meals</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 mb-10 max-w-lg"
          >
            Our nutrition experts create personalized diet plans that complement your training, ensuring you have the energy to perform and the nutrients to recover.
          </motion.p>

          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setDiet('non-vegan')}
              className={`px-8 py-3 rounded-2xl font-semibold transition-all ${diet === 'non-vegan' ? 'bg-gray-900 text-white shadow-xl' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
            >
              Non Vegan
            </button>
            <button 
              onClick={() => setDiet('vegan')}
              className={`px-8 py-3 rounded-2xl font-semibold transition-all ${diet === 'vegan' ? 'bg-gray-900 text-white shadow-xl' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
            >
              Vegan
            </button>
          </div>
          
          <p className="text-sm font-medium text-gray-400 italic">"The right fuel changes everything."</p>
        </div>

        {/* Right: Illustration */}
        <div className="relative">
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="relative z-10 p-4 bg-white rounded-full shadow-2xl border border-gray-50"
          >
            <div className="rounded-full overflow-hidden aspect-square relative">
                <Image 
                    src="/images/nutrition.png" 
                    alt="Healthy Bowl" 
                    width={500}
                    height={500}
                    className="object-cover"
                />
            </div>
          </motion.div>

          {/* Floating Calories Card */}
          <motion.div 
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-1/4 -right-10 glass-card p-6 w-56 z-20 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
               <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Calories</p>
                  <p className="text-xl font-bold">2,150 <span className="text-xs text-gray-400 font-normal">/ 2,500</span></p>
               </div>
               <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-500">
                  <Flame size={20} fill="currentColor" />
               </div>
            </div>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
               <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '86%' }}
                className="h-full bg-orange-500 rounded-full" 
               />
            </div>
            <p className="text-[10px] text-gray-400 mt-2 font-medium">Keep it up! 350 kcal left today.</p>
          </motion.div>

          {/* Background circles */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] circular-pattern opacity-10 -z-10 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
