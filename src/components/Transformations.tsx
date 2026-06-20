import React, { useState } from 'react';
import { Calendar, Weight, TrendingDown, ArrowRight } from 'lucide-react';

const stories = [
  {
    id: 1,
    name: 'David Jenkins',
    achievement: 'Lean Muscle Rebuild',
    beforeWeight: '220 lbs',
    afterWeight: '185 lbs',
    lost: '35 lbs',
    time: '12 Weeks',
    program: 'Fat Loss & Strength',
    quote: '"The structured strength cycles combined with macro tracking completely shifted my metabolism. I am stronger at 35 than I was at 22."',
    beforeImage: '/images/before_athlete.png',
    afterImage: '/images/after_athlete.png',
  },
  {
    id: 2,
    name: 'Sarah Miller',
    achievement: 'Body Recomposition',
    beforeWeight: '165 lbs',
    afterWeight: '142 lbs',
    lost: '23 lbs',
    time: '16 Weeks',
    program: 'Personal Training',
    quote: '"I didn\'t just lose weight; I completely changed my body composition. The coaching went beyond gym sessions into my daily sleep and hydration habits."',
    // Re-use before/after images or use premium placeholder styling if needed, but since we have them, we will use the same interactive showcase
    beforeImage: '/images/before_athlete.png',
    afterImage: '/images/after_athlete.png',
  },
  {
    id: 3,
    name: 'Marcus Thorne',
    achievement: 'Athletic Conditioning',
    beforeWeight: '240 lbs',
    afterWeight: '210 lbs',
    lost: '30 lbs',
    time: '10 Weeks',
    program: 'Group Performance',
    quote: '"EliteFit\'s group coaching and high-intensity modules helped me regain my collegiate conditioning levels and eliminate chronic lower back pain."',
    beforeImage: '/images/before_athlete.png',
    afterImage: '/images/after_athlete.png',
  },
];

export default function Transformations() {
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 percentage
  const activeStory = stories[activeStoryIdx];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section id="transformations" className="relative py-24 bg-background overflow-hidden border-t border-white/5">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs font-bold tracking-widest text-accent uppercase">
              CLIENT TESTIMONIALS
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white font-display">
            REAL PEOPLE. <span className="text-gradient-accent">REAL RESULTS.</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
            Witness the physical proof of structured coaching and relentless personal effort. Slide left and right to inspect the transformation details.
          </p>

          {/* Client Selection Tabs */}
          <div className="flex flex-wrap justify-center gap-3 pt-6">
            {stories.map((story, idx) => (
              <button
                key={story.id}
                onClick={() => {
                  setActiveStoryIdx(idx);
                  setSliderPosition(50); // reset slider
                }}
                className={`px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full border transition-all duration-300 ${
                  activeStoryIdx === idx
                    ? 'bg-accent border-accent text-white shadow-accentGlow'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20'
                }`}
              >
                {story.name}
              </button>
            ))}
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Before/After Slider */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* The Image Container */}
            <div className="relative w-full max-w-[550px] aspect-[3/4] md:aspect-[3/4] rounded-2xl overflow-hidden border border-white/15 select-none bg-cardBg shadow-2xl">
              
              {/* After Image (Background) */}
              <img
                src={activeStory.afterImage}
                alt={`${activeStory.name} After`}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute bottom-6 right-6 bg-accent text-white px-3.5 py-1 text-xs font-black uppercase tracking-wider rounded z-20 shadow-md">
                After
              </div>

              {/* Before Image (Foreground, clipped) */}
              <div
                className="absolute inset-0 w-full h-full overflow-hidden z-10"
                style={{
                  clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                }}
              >
                <img
                  src={activeStory.beforeImage}
                  alt={`${activeStory.name} Before`}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  style={{ width: '100%', height: '100%' }} // ensure matches container size
                />
                <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 text-white px-3.5 py-1 text-xs font-black uppercase tracking-wider rounded">
                  Before
                </div>
              </div>

              {/* Slider Line Divider */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white z-20 pointer-events-none slider-handle"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Drag Handle Button */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border-2 border-accent text-black flex items-center justify-center shadow-lg font-black text-sm select-none">
                  ↔
                </div>
              </div>

              {/* Transparent Range Input Overlay for Drag control */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                aria-label="Drag to view before and after comparison"
              />

            </div>
            <p className="text-xs text-gray-500 mt-4 font-semibold uppercase tracking-wider">
              ← Drag slider to compare before & after →
            </p>
          </div>

          {/* Right Column: Client Metrics & Insights */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-bold text-accent uppercase tracking-widest">{activeStory.achievement}</span>
              <h3 className="text-3xl md:text-4xl font-black tracking-tight text-white font-display">
                {activeStory.name}
              </h3>
              <p className="text-sm font-semibold text-gray-400">
                Program enrolled: <span className="text-white">{activeStory.program}</span>
              </p>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-cardBg border border-cardBorder p-4 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Weight size={14} className="text-accent" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Weight Lost</span>
                </div>
                <p className="text-2xl font-black text-white font-display">
                  {activeStory.lost}
                </p>
              </div>

              <div className="bg-cardBg border border-cardBorder p-4 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-gray-400">
                  <Calendar size={14} className="text-accent" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Timeline</span>
                </div>
                <p className="text-2xl font-black text-white font-display">
                  {activeStory.time}
                </p>
              </div>

              <div className="bg-cardBg border border-cardBorder p-4 rounded-xl space-y-1">
                <div className="flex items-center gap-1.5 text-gray-400">
                  <TrendingDown size={14} className="text-accent" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Change</span>
                </div>
                <p className="text-lg font-black text-white font-display leading-tight pt-1">
                  {activeStory.beforeWeight} → {activeStory.afterWeight}
                </p>
              </div>
            </div>

            {/* Client Quote Box */}
            <div className="relative bg-white/5 border border-white/10 p-6 rounded-xl italic text-gray-300 leading-relaxed font-normal">
              <span className="absolute -top-4 -left-2 text-6xl text-accent/30 font-serif leading-none select-none">“</span>
              <p className="relative z-10 z-index text-sm">{activeStory.quote}</p>
            </div>

            {/* Call to action */}
            <div className="pt-2">
              <button
                onClick={() => {
                  const target = document.querySelector('#membership');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 group text-white text-sm font-bold uppercase tracking-widest border-b border-accent pb-1 hover:text-accent transition-colors"
              >
                Start your transformation
                <ArrowRight size={16} className="text-accent group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
