import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

const menuItems = [
  { id: 1, name: 'Big Mac', emoji: '🍔', price: '$5.99', desc: 'Two 100% beef patties, Special Sauce, lettuce, cheese, pickles, onions.' },
  { id: 2, name: 'McChicken', emoji: '🍗', price: '$2.49', desc: 'Crispy chicken patty topped with mayonnaise and shredded lettuce.' },
  { id: 3, name: 'Large Fries', emoji: '🍟', price: '$3.49', desc: 'Our World Famous Fries. Golden, crispy, and perfectly salted.' },
  { id: 4, name: 'McFlurry', emoji: '🍦', price: '$3.99', desc: 'Creamy vanilla soft serve mixed with your favorite crushed cookies.' },
  { id: 5, name: 'Quarter Pounder', emoji: '🍔', price: '$6.29', desc: 'A quarter pound of 100% fresh beef cooked right when you order.' },
  { id: 6, name: 'Filet-O-Fish', emoji: '🐟', price: '$4.79', desc: 'Wild-caught Alaskan Pollock, topped with melty cheese.' },
];

export function FanFavorites() {
  return (
    <section id="menu" className="flex-1 bg-white rounded-2xl p-4 flex flex-col border border-gray-100 shadow-sm shrink-0 min-h-[400px]">
      <div className="flex justify-between items-center mb-4 shrink-0 px-1">
        <h2 className="text-xl font-black italic uppercase text-gray-900">Fan Favorites</h2>
        <span className="text-[#DA291C] text-[10px] font-bold border-b-2 border-[#DA291C] cursor-pointer tracking-widest uppercase pb-0.5 hover:text-black hover:border-black transition-colors">
          View Full Menu
        </span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 flex-1 overflow-y-auto dense-col pb-2 pr-1">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="bg-[#F9F9F9] p-4 rounded-xl border border-gray-100 flex flex-col items-center text-center hover:shadow-lg transition-all group cursor-pointer"
          >
            <span className="text-4xl mb-3 group-hover:scale-110 transition-transform block drop-shadow-sm select-none">{item.emoji}</span>
            <h3 className="font-bold text-[13px] text-gray-900 leading-tight mb-1">{item.name}</h3>
            <p className="text-[10px] text-gray-500 mb-3 leading-snug line-clamp-2 md:line-clamp-none flex-grow">{item.desc}</p>
            
            <div className="mt-auto flex items-center justify-between w-full pt-2">
              <span className="font-bold text-[#DA291C] text-sm">{item.price}</span>
              <button className="bg-[#FFC72C] text-black w-7 h-7 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-sm">
                <Plus size={16} strokeWidth={3} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
