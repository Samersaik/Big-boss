import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Trophy, Star, ShieldCheck, MapPin } from 'lucide-react';

const features = [
  { icon: Trophy, count: 10, suffix: '+', label: 'Years Experience' },
  { icon: Star, count: 4.4, suffix: '/5', label: 'Customer Rating' },
  { icon: ShieldCheck, count: 100, suffix: '%', label: 'Hygienic Setup' },
  { icon: MapPin, count: 1, suffix: '', label: 'Prime Location' },
];

function Counter({ end, suffix }: { end: number, suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, end]);

  return (
    <span ref={ref}>
      {Number.isInteger(end) ? Math.floor(count) : count.toFixed(1)}{suffix}
    </span>
  );
}

export default function Features() {
  return (
    <section className="py-20 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group border-r border-white/5 last:border-r-0"
            >
              <div className="mx-auto w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:border-amber-500 transition-all duration-300">
                <feature.icon className="w-8 h-8 text-amber-500 group-hover:text-[#0A0A0A] transition-colors duration-300" />
              </div>
              <h4 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">
                <Counter end={feature.count} suffix={feature.suffix} />
              </h4>
              <p className="text-gray-500 font-bold text-[10px] uppercase tracking-widest">{feature.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
