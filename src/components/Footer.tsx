import { Scissors, Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/5 pt-16 pb-8 relative z-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <a href="#home" className="flex items-center space-x-2 group mb-6">
              <Scissors className="w-6 h-6 text-amber-500" />
              <span className="font-black text-xl tracking-widest text-white uppercase group-hover:text-amber-500 transition-colors">
                BIG BOSS <span className="text-amber-500 group-hover:text-white transition-colors">MENZ</span>
              </span>
            </a>
            <p className="text-gray-500 text-xs leading-relaxed mb-6 font-medium">
              Premium men's grooming salon in New Delhi. Where style meets confidence. We are dedicated to providing the highest quality barbershop experience.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:bg-amber-500 hover:border-amber-500 hover:text-black transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:bg-amber-500 hover:border-amber-500 hover:text-black transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://wa.me/919818387395" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="text-white text-[10px] font-bold mb-6 tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-3 font-medium">
              <li><a href="#home" className="text-gray-500 hover:text-amber-500 transition-colors text-xs uppercase tracking-wider">Home</a></li>
              <li><a href="#about" className="text-gray-500 hover:text-amber-500 transition-colors text-xs uppercase tracking-wider">About Us</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-amber-500 transition-colors text-xs uppercase tracking-wider">Our Services</a></li>
              <li><a href="#gallery" className="text-gray-500 hover:text-amber-500 transition-colors text-xs uppercase tracking-wider">Gallery</a></li>
              <li><a href="#contact" className="text-gray-500 hover:text-amber-500 transition-colors text-xs uppercase tracking-wider">Book Appointment</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-white text-[10px] font-bold mb-6 tracking-widest uppercase">Services</h4>
            <ul className="space-y-3 font-medium">
              <li className="text-gray-500 text-xs uppercase tracking-wider">Haircuts & Styling</li>
              <li className="text-gray-500 text-xs uppercase tracking-wider">Beard Grooming</li>
              <li className="text-gray-500 text-xs uppercase tracking-wider">Hair Spa & Treatments</li>
              <li className="text-gray-500 text-xs uppercase tracking-wider">Skin Care for Men</li>
              <li className="text-gray-500 text-xs uppercase tracking-wider">Wedding Packages</li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-white text-[10px] font-bold mb-6 tracking-widest uppercase">Service Area</h4>
            <p className="text-gray-500 text-xs mb-4 leading-relaxed font-medium">
              Proudly serving West Patel Nagar, Patel Nagar, Karol Bagh & nearby areas in New Delhi.
            </p>
            <p className="text-amber-500 text-xs font-bold tracking-widest uppercase">
              G-23, West Patel Nagar Market
            </p>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-600 text-[10px] font-bold tracking-widest uppercase mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Big Boss Menz Saloon. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-amber-500 text-[10px] font-bold tracking-widest uppercase transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-amber-500 text-[10px] font-bold tracking-widest uppercase transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
