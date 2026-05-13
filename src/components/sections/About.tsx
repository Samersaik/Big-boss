import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const points = [
    "Expert Stylists",
    "Premium Products",
    "Hygienic Environment",
    "Personalized Service"
  ];

  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] rounded-sm overflow-hidden grayscale-[0.3] hover:grayscale-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070&auto=format&fit=crop" 
                alt="Barber grooming a client" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 to-transparent" />
            </div>
            
            {/* Decorative Offset Image */}
            <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square border-[6px] border-[#0A0A0A] bg-[#111111] rounded-sm z-20 hidden md:block overflow-hidden grayscale-[0.3] hover:grayscale-0 transition-all duration-700">
               <img 
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1988&auto=format&fit=crop" 
                alt="Premium grooming products" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center space-x-4 mb-6">
               <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500">About Us</span>
               <div className="h-px flex-1 bg-gradient-to-r from-amber-500/50 to-transparent"></div>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-[1.1] uppercase tracking-tighter">
              Crafting The <br/> <span className="italic text-amber-500">Modern</span> Gentleman
            </h2>
            
            <p className="text-gray-400 text-sm leading-relaxed mb-6 border-l-2 border-white/10 pl-4 py-1">
              Big Boss Menz Saloon has been serving the men of West Patel Nagar and surrounding areas with top-tier grooming services. We believe a haircut is more than just a trim—it's an experience that boosts confidence and defines your style.
            </p>
            
            <p className="text-gray-400 text-sm mb-10 leading-relaxed border-l-2 border-transparent pl-4">
              Our expert stylists deliver precise haircuts, luxurious hair spas, beard makeovers, and complete grooming experiences in a hygienic, modern, and relaxing atmosphere.
            </p>

            <ul className="grid grid-cols-2 gap-4 mb-10">
              {points.map((point, index) => (
                <li key={index} className="flex items-center text-gray-300 text-sm font-semibold uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-3"></span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="inline-flex flex-col mt-4">
              <a href="#services" className="text-amber-500 border-b border-amber-500/30 hover:border-amber-500 pb-1 font-bold tracking-[0.2em] uppercase text-xs transition-all inline-flex items-center group">
                Discover Our Services
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
