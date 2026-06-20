import { motion } from 'framer-motion';
import { Share2, AtSign, Link2, Star } from 'lucide-react';

const trainers = [
  {
    name: 'Marcus Vance',
    specialty: 'Strength & Conditioning',
    experience: '12 Years',
    image: '/images/trainer_marcus.png',
    certifications: ['CSCS', 'USAW L2', 'FMS'],
    bio: 'Marcus specializes in power development and mechanical optimization for elite collegiate and professional athletes.',
    rating: 5.0,
  },
  {
    name: 'Elena Rostova',
    specialty: 'Yoga & Holistic Nutrition',
    experience: '8 Years',
    image: '/images/trainer_elena.png',
    certifications: ['RYT-500 Yoga', 'PN-2 Nutrition', 'CISSN'],
    bio: 'Elena blends intensive vinyasa yoga with scientifically sound metabolic nutrition to build lean, flexible, and resilient physiques.',
    rating: 4.9,
  },
  {
    name: 'Jordan Chase',
    specialty: 'High Performance & Speed',
    experience: '9 Years',
    image: '/images/trainer_jordan.png',
    certifications: ['PES', 'NASM-CPT', 'EXOS Performance'],
    bio: 'Jordan focuses on explosive multi-directional speed, energy system conditioning, and injury prevention cycles.',
    rating: 5.0,
  },
];

export default function Trainers() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section id="trainers" className="relative py-24 bg-background overflow-hidden border-t border-white/5">
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs font-bold tracking-widest text-accent uppercase">
              EXPERT COACHING
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white font-display">
            MEET THE <span className="text-gradient-accent">ELITE</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
            Our coaches are elite practitioners, national competitors, and certified experts dedicated to maximizing your potential.
          </p>
        </div>

        {/* Trainers Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {trainers.map((trainer, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover="hover"
              className="relative h-[480px] rounded-2xl overflow-hidden border border-white/5 group bg-cardBg cursor-pointer"
            >
              {/* Trainer Image */}
              <motion.img
                src={trainer.image}
                alt={trainer.name}
                variants={{
                  hover: { scale: 1.05, filter: 'brightness(0.7)' },
                }}
                transition={{ duration: 0.6 }}
                className="w-full h-full object-cover object-center"
              />

              {/* Default View: Name & Role Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent flex flex-col justify-end p-8 transition-opacity duration-300 group-hover:opacity-0">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-accent">
                    <Star size={14} className="fill-accent" />
                    <span className="text-xs font-bold text-white">{trainer.rating.toFixed(1)}</span>
                  </div>
                  <h3 className="text-2xl font-black tracking-tight text-white font-display">
                    {trainer.name}
                  </h3>
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    {trainer.specialty}
                  </p>
                  <p className="text-xs text-white/50">
                    Experience: {trainer.experience}
                  </p>
                </div>
              </div>

              {/* Hover View: Slides up from bottom */}
              <motion.div
                variants={{
                  hover: { y: 0 },
                }}
                initial={{ y: '100%' }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 bg-background/95 p-8 flex flex-col justify-between border-t border-white/10"
              >
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-black tracking-tight text-white font-display">
                      {trainer.name}
                    </h3>
                    <p className="text-sm text-accent font-semibold uppercase tracking-wider">
                      {trainer.specialty}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold tracking-widest text-white/50 uppercase">Credentials</h4>
                    <div className="flex flex-wrap gap-2">
                      {trainer.certifications.map((cert) => (
                        <span key={cert} className="text-[10px] font-bold text-white bg-white/5 border border-white/10 px-2.5 py-1 rounded">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold tracking-widest text-white/50 uppercase">Philosophy</h4>
                    <p className="text-sm text-gray-400 leading-relaxed font-normal">
                      {trainer.bio}
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-6 border-t border-white/5">
                  <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                    Exp: {trainer.experience}
                  </span>
                  <div className="flex gap-3">
                    <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors">
                      <Share2 size={14} />
                    </a>
                    <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors">
                      <AtSign size={14} />
                    </a>
                    <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors">
                      <Link2 size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
