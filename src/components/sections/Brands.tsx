import { motion } from 'motion/react';

const brands = [
  "L'ORÉAL", "SCHWARZKOPF", "BEARDO", "BOMBAY SHAVING CO", "WAHL", "AMERICAN CREW"
];

export default function Brands() {
  return (
    <section className="py-12 bg-black border-y border-white/5 overflow-hidden relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-8">Trusted by Premium Brands</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-lg md:text-2xl font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-pointer"
            >
              {brand}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
