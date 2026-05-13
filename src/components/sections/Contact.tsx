import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500">Visit Us</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter"
          >
            Locate & <span className="italic text-amber-500">Connect</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Map & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <div className="bg-black border border-white/5 p-8 rounded-sm mb-8 flex-grow">
              <h3 className="text-xl font-bold text-white mb-8 tracking-wide uppercase">Contact Information</h3>
              <ul className="space-y-8">
                <li className="flex items-start group">
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-full mr-4 group-hover:bg-amber-500/20 transition-colors">
                    <MapPin className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Address</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">G-23, West Patel Nagar,<br/>Opposite Jhhule Wala Park,<br/>New Delhi, Delhi 110008</p>
                  </div>
                </li>
                <li className="flex items-start group">
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-full mr-4 group-hover:bg-amber-500/20 transition-colors">
                    <Phone className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Phone / WhatsApp</h4>
                    <a href="tel:+919818387395" className="text-gray-300 hover:text-amber-500 text-sm transition-colors border-b border-transparent hover:border-amber-500 pb-0.5">+91 98183 87395</a>
                  </div>
                </li>
                <li className="flex items-start group">
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-full mr-4 group-hover:bg-amber-500/20 transition-colors">
                    <Clock className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Working Hours</h4>
                    <p className="text-gray-300 text-sm">Mon - Sun: 8:30 AM - 9:15 PM</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="h-64 w-full rounded-sm overflow-hidden bg-[#111111] border border-white/5 opacity-80 hover:opacity-100 transition-opacity grayscale-[0.5] hover:grayscale-0">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14004.996155986968!2d77.15286461421045!3d28.6596954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d02ee2b3ffb73%3A0x2c7f40a95849bf69!2sBIG%20BOSS%20MENZ%20SALOON!5e0!3m2!1sen!2sin!4v1715690000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-black border border-white/5 p-8 md:p-12 rounded-sm relative overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50" />
            <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-tighter">Book an Appointment</h3>
            <p className="text-gray-400 text-sm mb-8">Leave your details and preferred time. We will get back to you to confirm your slot.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                  <input type="text" id="name" className="w-full bg-[#111111] border border-white/5 rounded-none px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500 focus:bg-black transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                  <input type="tel" id="phone" className="w-full bg-[#111111] border border-white/5 rounded-none px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500 focus:bg-black transition-colors" placeholder="+91 XXXX XXXX" />
                </div>
              </div>
              
              <div>
                <label htmlFor="service" className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Service Required</label>
                <select id="service" className="w-full bg-[#111111] border border-white/5 rounded-none px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500 focus:bg-black transition-colors appearance-none cursor-pointer">
                  <option value="">Select a service</option>
                  <option value="haircut">Haircut & Styling</option>
                  <option value="beard">Beard Grooming</option>
                  <option value="spa">Hair Spa</option>
                  <option value="facial">Facial & Skincare</option>
                  <option value="package">Grooming Package</option>
                </select>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Preferred Date</label>
                  <input type="date" id="date" className="w-full bg-[#111111] border border-white/5 rounded-none px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500 focus:bg-black transition-colors cursor-pointer" />
                </div>
                <div>
                  <label htmlFor="time" className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Preferred Time</label>
                  <select id="time" className="w-full bg-[#111111] border border-white/5 rounded-none px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500 focus:bg-black transition-colors appearance-none cursor-pointer">
                    <option value="">Select time</option>
                    <option value="morning">Morning (8:30 AM - 12:00 PM)</option>
                    <option value="afternoon">Afternoon (12:00 PM - 4:00 PM)</option>
                    <option value="evening">Evening (4:00 PM - 9:15 PM)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold uppercase tracking-widest py-4 mt-4 transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)]">
                Request Appointment
              </button>
            </form>
          </motion.div>
        
        </div>
      </div>
    </section>
  );
}
