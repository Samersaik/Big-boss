import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Do I need to book an appointment in advance?",
    answer: "While we welcome walk-ins, we highly recommend booking an appointment to ensure you get the time slots and stylist you prefer without any waiting time."
  },
  {
    question: "What products do you use for skin and hair treatments?",
    answer: "We use only premium, industry-leading brands carefully selected for men's specific grooming needs, ensuring the best results and minimal chemical exposure."
  },
  {
    question: "Do you offer packages for grooms?",
    answer: "Yes, we offer specialized Grooming Packages tailored for weddings and special events. This includes pre-wedding trials, skin detox, styling, and a complete confidence boost."
  },
  {
    question: "How much time does a typical haircut and beard trim take?",
    answer: "A standard haircut and beard styling session usually takes about 45 to 60 minutes. We believe in taking our time to deliver precision and perfection, never rushing the process."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#111111] relative z-10 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-amber-500">Clarifications</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter"
          >
            Common <span className="italic text-amber-500">Queries</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/5 bg-black rounded-sm overflow-hidden"
            >
              <button
                className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`text-xs font-bold uppercase tracking-wider pr-8 transition-colors ${openIndex === index ? 'text-amber-500' : 'text-gray-300 hover:text-white'}`}>{faq.question}</span>
                <span className={`p-2 rounded-full border transition-colors ${openIndex === index ? 'bg-amber-500 border-amber-500 text-black' : 'border-white/10 text-gray-500 hover:border-amber-500 hover:text-amber-500'}`}>
                  {openIndex === index ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0 mt-2">
                      <p className="text-gray-400 text-sm leading-relaxed pl-4 border-l-2 border-amber-500/30">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
