import { motion } from 'motion/react';
import { ArrowRight, Scissors } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center bg-no-repeat opacity-60 grayscale-[0.5]"
        style={{ backgroundPosition: '50% 30%' }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#0A0A0A] via-transparent to-transparent" />
      <div className="absolute inset-0 z-10 bg-black/40" />

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 right-1/4 z-20 opacity-20 hidden lg:block"
      >
        <Scissors className="w-48 h-48 text-amber-500" />
      </motion.div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2 py-1 px-3 bg-blue-600/20 border border-blue-500/50 rounded-full"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400">Premium New Delhi Grooming</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-black uppercase leading-[0.85] tracking-tighter mb-6 italic text-white"
          >
            Style <br />
            <span className="text-amber-500">Meets</span> <br /> Confidence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-md text-gray-400 mb-10 max-w-xl font-light border-l-2 border-amber-500/30 pl-4 py-1"
          >
            West Patel Nagar's ultimate destination for the modern man. Experience precision haircuts, legendary beard trims, and world-class hair spa treatments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-amber-500 text-black text-sm font-bold uppercase tracking-tighter hover:bg-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] group"
            >
              Book Appointment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-white/20 text-white hover:border-amber-500 hover:text-amber-400 text-sm font-bold uppercase tracking-tighter transition-all"
            >
              Explore Services
            </a>
          </motion.div>

          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 flex gap-6 items-center flex-wrap"
          >
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">4.4+</span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Google Rating</span>
            </div>
            <div className="w-[1px] h-10 bg-white/10 hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">12k+</span>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">Cuts Served</span>
            </div>
            <div className="w-[1px] h-10 bg-white/10 hidden sm:block"></div>
            <div className="flex flex-col">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Headquarters</span>
              <span className="text-xs font-semibold text-white">G-23, West Patel Nagar</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
