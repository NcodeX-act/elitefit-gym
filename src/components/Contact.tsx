import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Camera, Play, Users2, MessageCircle, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div id="contact" className="bg-[#0C0C0C]">
      
      {/* 1. Dramatic Premium CTA Section */}
      <section className="relative py-28 bg-gradient-to-b from-background via-[#110505] to-background overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,77,77,0.08)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl md:text-7xl font-black tracking-tighter text-white font-display leading-[1.05]"
          >
            READY TO BECOME <br />
            THE <span className="text-accent text-glow">BEST VERSION</span> <br />
            OF YOURSELF?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 text-base md:text-lg max-w-xl mx-auto leading-relaxed"
          >
            Join EliteFit today and start working with our master trainers to unlock your ultimate strength, endurance, and aesthetic levels.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pt-4"
          >
            <button
              onClick={() => {
                const target = document.querySelector('#contact-form');
                if (target) target.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-10 py-5 bg-accent hover:bg-accentDark text-white font-black tracking-widest uppercase rounded shadow-accentGlow hover:shadow-accentGlowLarge transition-all duration-300 text-sm"
            >
              START TODAY
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. Detailed Contact Grid Section */}
      <section id="contact-form" className="relative py-24 bg-background border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 text-left space-y-8 lg:pr-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-xs font-bold tracking-widest text-accent uppercase">
                  GET IN TOUCH
                </span>
              </div>
              <h3 className="text-4xl md:text-5xl font-black tracking-tight text-white font-display">
                SPEAK WITH <br />A <span className="text-gradient-accent">COACH</span>
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Have questions about programs, membership levels, or recovery facilities? Fill out the details and a coach will reach out to organize your target assessment.
              </p>
            </div>

            {/* Info Items */}
            <div className="space-y-6 pt-4">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Phone</span>
                  <p className="text-white text-base font-semibold font-display">+1 (800) 555-0199</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Email</span>
                  <p className="text-white text-base font-semibold font-display">coaching@elitefit.com</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">HQ Address</span>
                  <p className="text-white text-base font-semibold font-display">128 Performance Dr, New York, NY</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="space-y-3 pt-6 border-t border-white/5">
              <h4 className="text-xs font-bold tracking-widest text-white/50 uppercase">Follow EliteFit</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors" aria-label="Instagram">
                  <Camera size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors" aria-label="Youtube">
                  <Play size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors" aria-label="Facebook">
                  <Users2 size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors" aria-label="Twitter">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact form card */}
          <div className="lg:col-span-7 bg-[#111111] border border-white/10 p-8 md:p-10 rounded-2xl">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 text-left">
                      <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-background border border-white/10 px-4 py-3 rounded text-sm text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      />
                    </div>

                    <div className="space-y-2 text-left">
                      <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full bg-background border border-white/10 px-4 py-3 rounded text-sm text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-left">
                    <label htmlFor="phone" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-background border border-white/10 px-4 py-3 rounded text-sm text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>

                  <div className="space-y-2 text-left">
                    <label htmlFor="message" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Describe Your Goals</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about what you want to achieve, your current training frequency, or any questions about programs..."
                      className="w-full bg-background border border-white/10 px-4 py-3 rounded text-sm text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-accent hover:bg-accentDark text-white font-bold uppercase tracking-widest text-xs transition-all duration-300 rounded shadow-accentGlow hover:shadow-accentGlowLarge flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Submitting Request...</span>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="flex justify-center text-accent">
                    <CheckCircle size={64} className="stroke-[1.5]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black font-display text-white">Application Received</h4>
                    <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed">
                      Thank you for applying. An EliteFit high-performance coach will contact you within 2 hours to schedule your strategy consultation.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 bg-white/5 border border-white/10 hover:border-white hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

    </div>
  );
}
