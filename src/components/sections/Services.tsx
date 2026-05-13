import { motion } from 'motion/react';
import { Scissors, Sparkles, Droplets, Paintbrush, Smile, Hand, Baby, HeartHandshake } from 'lucide-react';

const services = [
  {
    icon: Scissors,
    title: 'Haircuts & Styling',
    description: 'Precision cuts tailored to your face shape and personal style preferences.',
    price: '₹200 - ₹500'
  },
  {
    icon: Sparkles,
    title: 'Beard Grooming & Shaping',
    description: 'Expert trimming, shaping, and conditioning for a sharp, majestic beard.',
    price: '₹150 - ₹300'
  },
  {
    icon: Droplets,
    title: 'Hair Spa & Treatments',
    description: 'Deep conditioning and scalp treatments to restore hair health and shine.',
    price: '₹500 - ₹1200'
  },
  {
    icon: Paintbrush,
    title: 'Hair Coloring & Highlights',
    description: 'Premium coloring services from subtle cover-ups to vibrant highlights.',
    price: '₹400 - ₹1500'
  },
  {
    icon: Smile,
    title: 'Facial & Skin Care',
    description: 'Rejuvenating facials designed specifically for tough male skin.',
    price: '₹600 - ₹2000'
  },
  {
    icon: Hand,
    title: 'Head Massage',
    description: 'Relaxing hot oil or dry head massages to relieve stress and tension.',
    price: '₹150 - ₹400'
  },
  {
    icon: Baby,
    title: "Kid's Haircuts",
    description: 'Patient and fun haircut experiences for the little gentlemen.',
    price: '₹150 - ₹250'
  },
  {
    icon: HeartHandshake,
    title: 'Grooming Packages',
    description: 'Comprehensive wedding and party ready packages for special occasions.',
    price: 'Custom'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#111111] border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500">Elite Services</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter"
          >
            Premium Grooming <br /> <span className="italic text-amber-500">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm max-w-xl leading-relaxed"
          >
            From classic cuts to modern styling, our master barbers are equipped with the skills to ensure you leave looking and feeling your best.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-black border border-white/5 p-8 rounded-sm group hover:border-amber-500/50 transition-colors relative overflow-hidden flex flex-col cursor-pointer"
            >
              {/* Decorative gradient blob */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-amber-500/5 rounded-full blur-[40px] group-hover:bg-amber-500/20 transition-all duration-700 pointer-events-none" />
              
              <service.icon className="w-10 h-10 text-amber-500 mb-6 transform group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300 relative z-10" />
              <h3 className="text-lg font-bold text-white mb-2 relative z-10 group-hover:text-amber-500 transition-colors tracking-tight uppercase">{service.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-6 flex-grow relative z-10">
                {service.description}
              </p>
              
              <div className="flex items-end justify-between border-t border-white/5 pt-4 mt-auto">
                <span className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">Starts at</span>
                <span className="text-amber-500/60 group-hover:text-amber-500 font-mono font-bold transition-colors">{service.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
