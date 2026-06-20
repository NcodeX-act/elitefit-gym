import { motion } from 'framer-motion';
import { Dumbbell, Flame, Target, Apple, Users, Crown, ArrowUpRight } from 'lucide-react';

const programs = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Build heavy muscle, improve posture, and maximize your raw power output using custom hypertrophy and strength cycles.',
    tag: 'Strength',
  },
  {
    icon: Flame,
    title: 'Fat Loss Program',
    description: 'Accelerate fat loss while maintaining lean mass. Combining high-intensity conditioning with metabolic resistance cycles.',
    tag: 'Conditioning',
  },
  {
    icon: Target,
    title: 'Personal Training',
    description: 'Work 1-on-1 with elite coaches who structure your routines, track execution, and hold you accountable daily.',
    tag: '1-on-1 Coaching',
  },
  {
    icon: Apple,
    title: 'Nutrition Coaching',
    description: 'Unleash your true energy levels. Custom, evidence-based meal plans tailored specifically to your physiology and schedule.',
    tag: 'Nutrition',
  },
  {
    icon: Users,
    title: 'Group Classes',
    description: 'High-energy, coach-led team training sessions that push your cardiovascular capacity in a supportive competitive culture.',
    tag: 'Community',
  },
  {
    icon: Crown,
    title: 'Elite Tailored Plan',
    description: 'Our ultimate luxury coaching tier. Combining DNA analysis, daily biometric tracking, and direct 24/7 access to medical staff.',
    tag: 'Luxury tier',
    highlighted: true,
  },
];

export default function Programs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  const handleScrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="programs" className="relative py-24 bg-background">
      <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs font-bold tracking-widest text-accent uppercase">
              ELITE PROGRAMS
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white font-display">
            CHOOSE YOUR <span className="text-gradient-accent">PATHWAY</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
            Our specialized training modules are engineered to push boundaries and yield undeniable physical transformations.
          </p>
        </div>

        {/* Programs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program, idx) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => handleScrollToSection('#membership')}
                className={`relative overflow-hidden cursor-pointer rounded-2xl border p-8 md:p-10 flex flex-col justify-between h-[320px] transition-all duration-300 ${
                  program.highlighted
                    ? 'bg-accent/5 border-accent/40 shadow-accentGlow hover:shadow-accentGlowLarge'
                    : 'bg-cardBg border-cardBorder hover:border-white/20 hover:bg-[#1b1b1b] glow-hover'
                }`}
              >
                {/* Background Glow Effect */}
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-accent/10 rounded-full blur-2xl opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className={`p-3 rounded-lg ${program.highlighted ? 'bg-accent text-white' : 'bg-white/5 text-accent'}`}>
                      <Icon size={24} />
                    </div>
                    <span className={`text-[10px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-full ${
                      program.highlighted 
                        ? 'bg-accent/25 text-white border border-accent/40' 
                        : 'bg-white/5 text-white/60 border border-white/5'
                    }`}>
                      {program.tag}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-black text-white font-display">
                    {program.title}
                  </h3>
                  
                  <p className="text-sm text-gray-400 leading-relaxed font-normal">
                    {program.description}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white mt-4 group">
                  Explore program 
                  <ArrowUpRight size={14} className="text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
