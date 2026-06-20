import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldAlert } from 'lucide-react';

const plans = [
  {
    name: 'Starter Plan',
    monthlyPrice: 99,
    annualPrice: 79,
    description: 'Essential access for dedicated individuals looking to establish a strict routine.',
    features: [
      'Standard gym access (5 AM - 10 PM)',
      'Custom workout plan template',
      'Locker room & shower access',
      '1 complimentary fitness assessment',
    ],
    cta: 'Begin Starter',
    popular: false,
  },
  {
    name: 'Pro Plan',
    monthlyPrice: 189,
    annualPrice: 149,
    description: 'Our most sought-after plan. Built for those who train with high intensity and focus.',
    features: [
      '24/7 keycard access to all locations',
      'Monthly 1-on-1 coaching session',
      'Customized nutrition templates',
      'Weekly small group training classes',
      'Full recovery area access (Sauna & Cold Plunge)',
    ],
    cta: 'Go Pro',
    popular: false,
  },
  {
    name: 'Elite Plan',
    monthlyPrice: 349,
    annualPrice: 279,
    description: 'The ultimate luxury fitness experience. Complete, high-performance coaching and biometrics.',
    features: [
      'VIP 24/7 access + Elite Lounge entry',
      'Unlimited 1-on-1 personal coaching',
      'Customized daily nutrition & meal plans',
      'Daily recovery therapy (Cryo & Hyperbaric)',
      'EliteFit athletic apparel welcome package',
      'Priority booking for seminars & workshops',
    ],
    cta: 'Achieve Elite',
    popular: true,
  },
];

export default function Membership() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="membership" className="relative py-24 bg-[#080808] overflow-hidden border-t border-white/5">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs font-bold tracking-widest text-accent uppercase">
              MEMBERSHIP TIERS
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white font-display">
            MEMBERSHIP <span className="text-gradient-accent">PLANS</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
            Invest in your longevity. Select a pricing structure tailored to support your ultimate physical capabilities.
          </p>

          {/* Pricing Toggle */}
          <div className="flex items-center justify-center gap-4 pt-6">
            <span className={`text-sm font-semibold transition-colors ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-8 bg-cardBg border border-white/15 rounded-full p-1 relative transition-colors focus:outline-none"
              aria-label="Toggle billing interval"
            >
              <motion.div
                layout
                className="w-6 h-6 bg-accent rounded-full"
                animate={{ x: isAnnual ? 22 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <div className="flex items-center gap-1.5">
              <span className={`text-sm font-semibold transition-colors ${isAnnual ? 'text-white' : 'text-gray-400'}`}>Annually</span>
              <span className="text-[10px] font-black uppercase bg-accent text-white px-2 py-0.5 rounded-full tracking-wide">
                Save 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className={`relative flex flex-col justify-between rounded-2xl p-8 md:p-10 border transition-all duration-300 ${
                  plan.popular
                    ? 'bg-accent/5 border-accent shadow-accentGlow hover:shadow-accentGlowLarge lg:scale-105 z-10'
                    : 'bg-cardBg border-cardBorder hover:border-white/20'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </div>
                )}

                {/* Plan Header */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold font-display text-white">{plan.name}</h3>
                    <p className="text-xs text-gray-400 font-normal leading-relaxed">{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className="py-4 border-y border-white/5 flex items-baseline gap-1">
                    <span className="text-gray-400 text-2xl font-light">$</span>
                    <span className="text-5xl font-black font-display text-white tracking-tight">{price}</span>
                    <span className="text-gray-400 text-sm font-semibold">/mo</span>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 pt-4">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300 font-normal">
                        <span className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                          plan.popular ? 'bg-accent/20 text-accent' : 'bg-white/5 text-gray-400'
                        }`}>
                          <Check size={12} className="stroke-[3]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Plan CTA Button */}
                <div className="pt-8">
                  <button
                    className={`w-full py-4 text-xs font-bold uppercase tracking-widest rounded transition-all duration-300 ${
                      plan.popular
                        ? 'bg-accent hover:bg-accentDark text-white shadow-accentGlow hover:shadow-accentGlowLarge'
                        : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Security / Quality Assurance Badge */}
        <div className="flex items-center justify-center gap-2 mt-12 text-xs text-gray-500 font-semibold uppercase tracking-wider">
          <ShieldAlert size={14} />
          <span>No long term contract required • 14 day money back guarantee</span>
        </div>

      </div>
    </section>
  );
}
