import { motion } from 'framer-motion';

const galleryItems = [
  {
    title: 'Strength Area',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
    size: 'col-span-1 row-span-1',
  },
  {
    title: 'Recovery Suite',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=600&auto=format&fit=crop',
    size: 'col-span-1 row-span-2 h-full min-h-[400px] md:min-h-0',
  },
  {
    title: 'Turf Performance Zone',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop',
    size: 'col-span-1 row-span-1',
  },
  {
    title: 'Elite VIP Lounge',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600&auto=format&fit=crop',
    size: 'col-span-1 md:col-span-2 row-span-1',
  },
  {
    title: 'Combat Arena',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=600&auto=format&fit=crop',
    size: 'col-span-1 row-span-2 h-full min-h-[400px] md:min-h-0',
  },
  {
    title: 'Olympic Platforms',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600&auto=format&fit=crop',
    size: 'col-span-1 row-span-1',
  },
];

export default function Gallery() {
  return (
    <section className="relative py-24 bg-background overflow-hidden border-t border-white/5">
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-xs font-bold tracking-widest text-accent uppercase">
              THE FACILITY
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white font-display">
            ELITEFIT <span className="text-gradient-accent">GALLERY</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl mx-auto leading-relaxed">
            Take a look inside our high-performance facility. Designed with premium materials, state-of-the-art platforms, and advanced recovery amenities.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`relative overflow-hidden rounded-2xl border border-white/10 group bg-cardBg cursor-pointer ${item.size}`}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:filter group-hover:brightness-75"
              />

              {/* Cover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

              {/* Title Text */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] tracking-widest uppercase font-extrabold text-accent">EliteFit Facility</span>
                <h3 className="text-lg md:text-xl font-bold font-display text-white mt-1">
                  {item.title}
                </h3>
              </div>

              {/* Glowing Hover Border */}
              <div className="absolute inset-0 border border-transparent group-hover:border-accent/40 rounded-2xl pointer-events-none transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
