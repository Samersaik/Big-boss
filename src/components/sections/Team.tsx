import { motion } from 'motion/react';
import { Instagram, Twitter } from 'lucide-react';

const team = [
  {
    name: 'Vikram Singh',
    role: 'Master Barber',
    image: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&q=80&w=800',
    desc: 'With over 12 years of experience, Vikram specializes in classic cuts and fade mastery.'
  },
  {
    name: 'Rahul Sharma',
    role: 'Beard Specialist',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800',
    desc: 'Rahul brings artistry to beard shaping, ensuring every edge is perfectly crafted.'
  },
  {
    name: 'Aryn Kapoor',
    role: 'Color & Spa Expert',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800',
    desc: 'The chemical specialist who transforms hair health and provides ultimate relaxation.'
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-[#0A0A0A] relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500">The Artisans</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter"
          >
            Meet Our <span className="italic text-amber-500">Stylists</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm max-w-xl leading-relaxed"
          >
            Our team of expert barbers and stylists are passionate about their craft and dedicated to delivering the perfect look for every client.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-6 bg-[#111111] border border-white/5">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale-[0.8] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex justify-center gap-4">
                  <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-black transition-colors"><Instagram className="w-4 h-4" /></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-amber-500 hover:text-black transition-colors"><Twitter className="w-4 h-4" /></a>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold uppercase tracking-widest text-white mb-1 group-hover:text-amber-500 transition-colors">{member.name}</h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-3">{member.role}</p>
                <p className="text-sm text-gray-400 italic">"{member.desc}"</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
