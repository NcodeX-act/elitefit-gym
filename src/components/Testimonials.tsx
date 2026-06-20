import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Jonathan Reynolds',
    role: 'Co-Founder, TechFlow',
    rating: 5,
    review: 'The trainers here are on another level. CSCS credentials aren\'t just for show—they actually understand biomechanics and progressive overload. I have set new PRs in squat and deadlift in just 3 months while staying injury-free.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop',
  },
  {
    name: 'Clarissa Montgomery',
    role: 'Creative Director',
    rating: 5,
    review: 'EliteFit is the Equinox of athletic performance. It is extremely clean, the equipment is always maintained, and the recovery suite is perfect. Cold plunge and cryo are my absolute favorites after a heavy leg session.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop',
  },
  {
    name: 'Brandon Kim',
    role: 'Venture Capitalist',
    rating: 5,
    review: 'Joining the Elite coaching plan was the best investment I made this year. Having my macros and metabolic outputs calculated and adjusted weekly keeps me 100% on track. It is a highly analytical approach to performance.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop',
  },
];

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextTestimonial = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-play testimonial carousel
  useEffect(() => {
    const timer = setInterval(nextTestimonial, 8000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4, ease: 'easeIn' as const },
    }),
  };

  const active = testimonials[activeIdx];

  return (
    <section className="relative py-24 bg-[#080808] overflow-hidden border-t border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs font-bold tracking-widest text-accent uppercase">
              MEMBER VOICES
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white font-display">
            COMMUNITY <span className="text-gradient-accent">FEEDBACK</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[380px] md:min-h-[300px] flex items-center justify-center">
          
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeIdx}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full space-y-6 md:space-y-8"
            >
              {/* Quote Icon */}
              <div className="flex justify-center text-accent/20">
                <Quote size={48} className="fill-accent/5" />
              </div>

              {/* Review Text */}
              <p className="text-lg md:text-2xl text-gray-300 font-normal leading-relaxed max-w-3xl mx-auto px-4 md:px-12">
                "{active.review}"
              </p>

              {/* Stars */}
              <div className="flex justify-center gap-1">
                {Array.from({ length: active.rating }).map((_, idx) => (
                  <Star key={idx} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Author Info */}
              <div className="flex flex-col items-center gap-3">
                <img
                  src={active.image}
                  alt={active.name}
                  className="w-16 h-16 rounded-full object-cover border border-accent/40 shadow-accentGlow"
                />
                <div>
                  <h4 className="text-white font-display font-bold tracking-wide text-base">
                    {active.name}
                  </h4>
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                    {active.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 md:-left-12 w-12 h-12 rounded-full border border-white/10 hover:border-accent hover:text-accent text-white flex items-center justify-center transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 md:-right-12 w-12 h-12 rounded-full border border-white/10 hover:border-accent hover:text-accent text-white flex items-center justify-center transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Indicator Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > activeIdx ? 1 : -1);
                setActiveIdx(idx);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeIdx === idx ? 'bg-accent w-6' : 'bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
