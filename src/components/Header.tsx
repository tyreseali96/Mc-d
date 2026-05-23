import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Still keeping the logic in case it's ever needed, but layout handles it cleanly now.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Menu', 'Deals', 'Rewards', 'Locations'];

  return (
    <nav className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-50 shrink-0 shadow-sm relative">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
        <div className="bg-[#FFC72C] w-9 h-9 rounded-lg flex items-center justify-center shadow-sm">
          <span className="text-[#DA291C] text-2xl font-black leading-none drop-shadow-sm">M</span>
        </div>
        <span className="font-bold text-xl tracking-tight text-[#141414]">McDonald's</span>
      </div>

      <div className="hidden lg:flex gap-6 text-xs font-bold uppercase tracking-widest text-gray-600">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-[#DA291C] transition-colors">{link}</a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden md:block bg-[#DA291C] text-white px-5 py-2 rounded-full font-bold text-[11px] uppercase tracking-wider shadow-md hover:bg-[#b52217] transition-colors cursor-pointer">
          Order Now
        </button>
        
        <button className="md:hidden p-1 text-gray-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full border-t border-gray-100 overflow-hidden text-gray-900 z-50"
          >
            <div className="flex flex-col p-4 gap-2">
              {links.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-gray-800 font-bold py-3 px-4 hover:bg-gray-50 rounded-lg text-sm uppercase tracking-wide">
                  {link}
                </a>
              ))}
              <button className="bg-[#DA291C] hover:bg-[#b52217] text-white font-bold py-3 px-4 rounded-full mt-2 w-full text-center text-sm shadow-md transition-shadow uppercase tracking-wide">
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
