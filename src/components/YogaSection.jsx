"use client";
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const programs = [
  {
    title: "Muscle Stretch",
    description: "Deep tissue release for better mobility.",
    img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Relaxation Stretch",
    description: "Centering exercises for mind-body balance.",
    img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Balance Booster",
    description: "Core-focused stability training.",
    img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Flexibility Enhancer",
    description: "Dynamic flows for increased range of motion.",
    img: "https://images.unsplash.com/photo-1518611012118-29a97d9ced4a?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Full Body Stretch",
    description: "Comprehensive routine for daily wellness.",
    img: "https://images.unsplash.com/photo-1599447421416-3414502d18a5?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Strength Flow",
    description: "Powerful poses to build resilient muscle.",
    img: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?q=80&w=800&auto=format&fit=crop",
  },
];

export default function YogaSection() {
  return (
    <section id="programs" className="py-24 px-6 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-bold mb-4">Find Your Perfect <br /><span className="text-blue-600">Yoga Style</span></h2>
            <p className="text-gray-500 max-w-md">Explore different yoga styles tailored to your needs, from flexibility and balance to relaxation and strength.</p>
          </div>
          <button className="px-10 py-3 bg-gray-900 text-white rounded-full font-semibold hover:bg-black transition-all">
            Check All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-100 p-4 transition-all hover:shadow-xl"
            >
              <div className="relative h-64 rounded-[2rem] overflow-hidden mb-6">
                 <img 
                    src={program.img} 
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors" />
              </div>

              <div className="px-4 pb-4 flex justify-between items-end">
                <div>
                  <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">{program.description}</p>
                </div>
                <button className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                   <ArrowUpRight size={20} />
                </button>
              </div>
              
              {/* Background Text Decoration */}
              <div className="absolute top-10 left-10 pointer-events-none opacity-[0.03] select-none">
                 <span className="text-8xl font-black italic">YOGA</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
