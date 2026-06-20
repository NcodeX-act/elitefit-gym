import { Camera, Play, Users2, MessageCircle } from 'lucide-react';

const socialLinks = [
  { icon: Camera, href: '#', name: 'Instagram' },
  { icon: Play, href: '#', name: 'Youtube' },
  { icon: Users2, href: '#', name: 'Facebook' },
  { icon: MessageCircle, href: '#', name: 'Twitter' },
];

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Programs', href: '#programs' },
  { name: 'Trainers', href: '#trainers' },
  { name: 'Membership', href: '#membership' },
  { name: 'Transformations', href: '#transformations' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#080808] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Column 1: Brand Info */}
        <div className="space-y-4">
          <a href="#home" className="text-2xl font-black tracking-wider text-white font-display">
            ELITE<span className="text-accent">FIT</span>
          </a>
          <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
            EliteFit is a premium performance environment built for those who demand more from their training, coaching, and community.
          </p>
          <div className="flex gap-4 pt-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-all duration-300"
                  aria-label={social.name}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-white font-display font-semibold uppercase tracking-wider text-sm mb-6">Navigation</h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact Details */}
        <div>
          <h4 className="text-white font-display font-semibold uppercase tracking-wider text-sm mb-6">Location & Hours</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>128 Performance Dr, Suite 500</li>
            <li>New York, NY 10013</li>
            <li className="pt-2">Mon - Fri: 5:00 AM - 10:00 PM</li>
            <li>Sat - Sun: 7:00 AM - 8:00 PM</li>
          </ul>
        </div>

        {/* Column 4: Newsletter/Join */}
        <div>
          <h4 className="text-white font-display font-semibold uppercase tracking-wider text-sm mb-6">Stay Elite</h4>
          <p className="text-sm text-gray-400 mb-4 leading-relaxed">
            Subscribe to receive exclusive training insights, workout guides, and priority event access.
          </p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="bg-background border border-white/10 px-4 py-2.5 text-sm text-white rounded-l focus:outline-none focus:border-accent w-full transition-colors"
            />
            <button
              type="submit"
              className="bg-accent hover:bg-accentDark px-4 py-2.5 text-sm font-bold text-white rounded-r transition-colors"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>&copy; {currentYear} EliteFit. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}
