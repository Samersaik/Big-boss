import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Regular Client",
    content: "Best salon in West Patel Nagar! The stylists are highly professional, and the ambiance is premium. I got a fantastic skin fade and beard trim. Highly recommend this place for a quality grooming experience.",
    rating: 5
  },
  {
    name: "Aman Gupta",
    role: "First-time Visitor",
    content: "Incredible service. I went in for a hair spa and haircut, and the results were amazing. They use genuine products and the staff is very polite. The hygiene standards are top-notch.",
    rating: 5
  },
  {
    name: "Vikram Singh",
    role: "Groom-to-be",
    content: "Took their wedding grooming package and it was worth every penny. The facial and pre-wedding styling really boosted my confidence for the big day. Thanks to the whole team at Big Boss!",
    rating: 5
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isHovered]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-[#111111] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center space-x-4 mb-4">
               <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500">Client Reviews</span>
               <div className="h-px flex-1 bg-gradient-to-r from-amber-500/50 to-transparent"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter">
              Gentlemen's <br/> <span className="italic text-amber-500">Feedback</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md border-l-2 border-white/10 pl-4 py-1">
              Don't just take our word for it. Here's what men in our community have to say about their experience at Big Boss Menz Saloon.
            </p>
            
            <div className="flex space-x-4 mt-8">
              <button onClick={prev} className="w-12 h-12 flex items-center justify-center rounded-full border border-white/10 hover:border-amber-500 text-white hover:text-amber-500 transition-all hover:bg-amber-500/10">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={next} className="w-12 h-12 flex items-center justify-center rounded-full border border-white/10 hover:border-amber-500 text-white hover:text-amber-500 transition-all hover:bg-amber-500/10">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div 
            className="relative bg-black border border-white/5 p-8 md:p-12 rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <Quote className="absolute top-8 right-8 w-16 h-16 text-white/5 pointer-events-none" />
            
            <div className="min-h-[250px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex space-x-1 mb-6">
                     {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                       <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                     ))}
                  </div>
                  <p className="text-xl md:text-2xl text-gray-300 leading-relaxed italic mb-8 relative z-10 font-serif">
                    "{testimonials[currentIndex].content}"
                  </p>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-1">{testimonials[currentIndex].name}</h4>
                    <p className="text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em]">{testimonials[currentIndex].role}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute bottom-8 right-8 flex space-x-2">
              {testimonials.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${idx === currentIndex ? 'bg-amber-500 w-4' : 'bg-white/20 hover:bg-white/40'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
