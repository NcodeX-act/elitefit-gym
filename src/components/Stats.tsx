import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatItemProps {
  value: string;
  label: string;
}

function StatCounter({ value, label }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Extract number and suffix (e.g. "1000+" -> 1000 & "+", "50K+" -> 50 & "K+")
  const parseValue = (val: string) => {
    if (val.includes('K')) {
      return { target: parseFloat(val.replace('K+', '')), suffix: 'K+' };
    }
    return { target: parseInt(val.replace('+', ''), 10), suffix: '+' };
  };

  const { target, suffix } = parseValue(value);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1.5; // seconds
    let startTime: number | null = null;

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const currentVal = Math.floor(progress * (target - start) + start);
      setCount(currentVal);

      if (progress < 1) {
        window.requestAnimationFrame(animateCount);
      }
    };

    window.requestAnimationFrame(animateCount);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-center space-y-2 py-6 px-4 border-r border-white/5 last:border-r-0 md:border-r md:odd:border-r-white/5 lg:border-r lg:border-white/5">
      <div className="font-display text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white">
        <span>{count}</span>
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="text-xs md:text-sm font-semibold tracking-wider text-gray-400 uppercase">
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  const statsData = [
    { value: '1000+', label: 'Members' },
    { value: '20+', label: 'Expert Trainers' },
    { value: '10+', label: 'Years Experience' },
    { value: '50K+', label: 'Workouts Completed' },
  ];

  return (
    <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-6 md:px-12 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="glassmorphism grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 p-8 rounded-2xl pointer-events-auto"
      >
        {statsData.map((stat, idx) => (
          <StatCounter key={idx} value={stat.value} label={stat.label} />
        ))}
      </motion.div>
    </section>
  );
}
