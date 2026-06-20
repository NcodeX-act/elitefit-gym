import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.2, ease: 'easeOut' as const },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
    animateReverse: {
      y: [0, 15, 0],
      transition: {
        duration: 7,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
  };

  const handleScrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden pt-24 lg:pt-0">
      {/* Background Decorative Blur Gradients */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Side Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left space-y-6 md:space-y-8"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-white/70 uppercase">
              PREMIUM FITNESS EXPERIENCE
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white font-display leading-[1.05]"
          >
            TRANSFORM <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">YOUR BODY.</span> <br />
            TRANSFORM <br />
            <span className="text-accent text-glow">YOUR LIFE.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-base md:text-lg max-w-xl font-normal leading-relaxed"
          >
            Achieve your fitness goals with expert coaching, personalized programs, and a community built for results.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={() => handleScrollToSection('#membership')}
              className="px-8 py-4 bg-accent hover:bg-accentDark text-white font-bold tracking-wider uppercase transition-all duration-300 rounded shadow-accentGlow hover:shadow-accentGlowLarge text-sm text-center"
            >
              Start Your Journey
            </button>
            <button
              onClick={() => handleScrollToSection('#contact')}
              className="px-8 py-4 bg-transparent border border-white/20 hover:border-white hover:bg-white/5 text-white font-bold tracking-wider uppercase transition-all duration-300 rounded text-sm text-center"
            >
              Book Free Trial
            </button>
          </motion.div>
        </motion.div>

        {/* Right Side Graphics & Athlete Image */}
        <div className="lg:col-span-5 relative w-full flex justify-center items-center h-[400px] md:h-[600px] lg:h-[700px]">
          
          {/* Subtle floating shapes */}
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="absolute top-10 left-10 w-24 h-24 border border-accent/20 rounded-lg pointer-events-none"
          />
          <motion.div
            variants={floatingVariants}
            animate="animateReverse"
            className="absolute bottom-20 right-10 w-32 h-32 border border-white/5 rounded-full pointer-events-none"
          />
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-accent/10 filter blur-[80px]" />

          {/* Large Premium Fitness Athlete Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative w-[300px] md:w-[450px] lg:w-[480px] h-[90%] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black"
          >
            <img
              src="/images/hero_athlete.png"
              alt="Elite Athlete"
              className="w-full h-full object-cover object-center"
            />
            {/* Dark elegant overlay at the bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
            <div className="absolute inset-x-0 bottom-8 px-6 text-center">
              <span className="text-xs uppercase tracking-widest text-accent font-bold">EliteFit Athlete</span>
              <p className="text-white text-lg font-display font-semibold">Push Your Limits</p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
