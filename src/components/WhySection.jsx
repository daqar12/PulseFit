"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Activity, Heart, Zap } from 'lucide-react';

const features = [
  {
    title: "Improved Circulation",
    description: "Enhanced blood flow for better performance and recovery.",
    icon: <Activity className="text-blue-600" size={24} />,
  },
  {
    title: "Healthy Heart",
    description: "Tailored cardio routines to strengthen your cardiovascular system.",
    icon: <Heart className="text-blue-600" size={24} />,
  },
  {
    title: "Joint Support",
    description: "Balanced exercises designed to protect and strengthen joints.",
    icon: <Zap className="text-blue-600" size={24} />,
  },
];

export default function WhySection() {
  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-7xl mx-auto bg-gray-50 rounded-[4rem] overflow-hidden">
        <div className="grid lg:grid-cols-2 items-center">
          {/* Left: Image */}
          <div className="relative h-[500px] lg:h-full min-h-[500px]">
            <Image 
              src="/images/runner.png" 
              alt="Runner Analysis" 
              fill
              className="object-cover"
            />
            {/* Glowing nodes overlay Simulation */}
            <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay" />
          </div>

          {/* Right: Content */}
          <div className="p-12 lg:p-24">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 text-gray-900">Why PulseFit Works</h2>
              <p className="text-gray-600 mb-12 text-lg">
                We combine biological insights with advanced training methodologies to ensure every workout is optimized for your body's unique needs.
              </p>

              <div className="space-y-6">
                {features.map((feature, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition-shadow"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
