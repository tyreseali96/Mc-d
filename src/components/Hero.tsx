import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative h-[240px] shrink-0 rounded-2xl overflow-hidden bg-black flex w-full shadow-sm group">
      <div className="absolute inset-0 bg-gradient-to-r from-[#DA291C] to-[#2c0502] opacity-80 z-0" />
      
      <div className="relative z-10 p-8 h-full flex flex-col justify-center w-full">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-black text-white leading-tight mb-2 uppercase italic drop-shadow-sm tracking-tight"
        >
          Crave It.<br />Order It. <span className="text-[#FFC72C]">Love It.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-200 text-xs md:text-sm max-w-sm mb-6 leading-relaxed font-medium drop-shadow-sm"
        >
          Fast, fresh, and delicious. Get your McDonald's favorites delivered right to your door with a single tap.
        </motion.p>
        
        <div className="flex gap-3">
          <button className="bg-[#DA291C] text-white px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-[#b52217] transition-colors cursor-pointer">
            Order Delivery
          </button>
          <button className="border-2 border-white text-white px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-colors cursor-pointer">
            Find Location
          </button>
        </div>
      </div>
      
      <div className="absolute right-4 bottom-[-15%] text-[180px] opacity-20 pointer-events-none select-none z-0 hidden md:block transition-transform duration-700 group-hover:scale-105 group-hover:-rotate-3">
        🍟
      </div>
    </section>
  );
}
