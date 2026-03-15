"use client";
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const events = [
  {
    title: "PulseFit Wellness Expo",
    type: "Full day event",
    date: "03.03.2025",
    location: "Hamida Stadium",
    id: "01"
  },
  {
    title: "Mind Balance Retreat",
    type: "Full day event",
    date: "08.03.2025",
    location: "Hamida Stadium",
    id: "02"
  },
  {
    title: "Training Workshop",
    type: "Full day workshop",
    date: "14.04.2025",
    location: "Hamida Stadium",
    id: "03"
  },
  {
    title: "Meal Planning Seminar",
    type: "Full day seminar",
    date: "25.04.2025",
    location: "Hamida Stadium",
    id: "04"
  }
];

export default function EventsSection() {
  return (
    <section id="events" className="py-24 overflow-hidden">
      {/* Title Banner */}
      <div className="bg-blue-600 py-10 mb-20 -rotate-1 scale-105 flex whitespace-nowrap overflow-hidden">
         <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 items-center text-white"
         >
            {[...Array(10)].map((_, i) => (
               <div key={i} className="flex gap-12 items-center">
                  <span className="text-5xl font-black uppercase italic tracking-tighter opacity-100">Exhibition</span>
                  <div className="w-12 h-12 rounded-full border-4 border-white/30 circular-pattern" />
               </div>
            ))}
         </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-6">
           {events.map((event, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group flex flex-col md:flex-row items-center justify-between p-8 rounded-[2rem] bg-white hover:bg-gray-50 border border-gray-100 transition-all cursor-pointer"
              >
                 <div className="flex items-center gap-10 w-full">
                    <span className="text-sm font-bold text-blue-600 opacity-50">{event.id}</span>
                    <div className="flex-1">
                       <h3 className="text-2xl md:text-3xl font-bold group-hover:text-blue-600 transition-colors uppercase tracking-tight">{event.title}</h3>
                       <div className="flex flex-wrap gap-6 mt-2 text-gray-500 text-sm font-medium">
                          <span className="flex items-center gap-2"><Calendar size={14} /> {event.date}</span>
                          <span className="flex items-center gap-2"><MapPin size={14} /> {event.location}</span>
                          <span className="px-3 py-1 bg-gray-100 rounded-lg text-[10px] uppercase font-bold tracking-widest">{event.type}</span>
                       </div>
                    </div>
                 </div>
                 
                 <div className="mt-6 md:mt-0 flex items-center gap-8 w-full md:w-auto justify-end">
                    <button className="px-8 py-3 bg-white border border-gray-200 rounded-full font-bold text-sm group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900 transition-all">
                       Reserve Your Spot
                    </button>
                    <ArrowRight className="text-gray-300 group-hover:text-blue-600 group-hover:translate-x-2 transition-all hidden md:block" />
                 </div>
              </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
