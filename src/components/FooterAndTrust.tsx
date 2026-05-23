import { Star, MapPin, Facebook, Twitter, Instagram, Map } from 'lucide-react';

export function FooterAndTrust() {
  const reviews = [
    { name: "Sarah J.", text: "The app makes breakfast runs so incredibly fast and easy. Absolute lifesaver on busy mornings!" },
    { name: "Mike T.", text: "MyMcDonald's rewards points pile up so fast. I get a free McChicken almost every week!" },
    { name: "Elena R.", text: "Always hot, always fresh. Delivery via the new platform has been completely flawless." }
  ];

  return (
    <footer className="bg-white border-t border-gray-200 lg:h-[108px] px-4 md:px-6 py-4 flex flex-col lg:flex-row items-center gap-6 lg:gap-4 shrink-0 w-full z-20 overflow-y-auto lg:overflow-hidden select-none">
      {/* Testimonials */}
      <div className="w-full lg:w-[28%] lg:border-r border-gray-100 lg:pr-6 shrink-0 flex flex-col justify-center h-full">
        <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">What Fans Say</h4>
        <div className="flex gap-4 overflow-x-auto snap-x dense-col">
          {reviews.map((r, i) => (
            <div key={i} className="min-w-full snap-start flex flex-col justify-center gap-1">
              <p className="text-[11px] font-medium leading-tight text-gray-800 line-clamp-2 italic">"{r.text}"</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[#FFC72C] flex">
                  <Star size={10} fill="currentColor"/>
                  <Star size={10} fill="currentColor"/>
                  <Star size={10} fill="currentColor"/>
                  <Star size={10} fill="currentColor"/>
                  <Star size={10} fill="currentColor"/>
                </span>
                <span className="text-[9px] text-gray-500 font-bold uppercase">— {r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Locations */}
      <div className="w-full lg:w-[24%] lg:border-r border-gray-100 lg:px-6 shrink-0 flex flex-col justify-center h-full">
        <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Nearest Hub</h4>
        <div className="flex items-center gap-3 bg-[#F9F9F9] p-2 rounded-lg border border-gray-100">
          <span className="text-2xl drop-shadow-sm bg-white p-1.5 rounded-md shadow-sm">
            <MapPin size={18} className="text-[#DA291C]" fill="currentColor" />
          </span>
          <div className="flex-1">
            <p className="text-[11px] font-bold text-gray-900 tracking-tight leading-tight">500,000+ Locations</p>
            <p className="text-[9px] font-black text-green-600 uppercase tracking-wider mt-0.5">Open Now • 24/7</p>
          </div>
        </div>
      </div>

      {/* Footer main */}
      <div className="flex-1 flex flex-col items-center justify-center shrink-0 w-full text-center px-4">
        <div className="flex gap-3 mb-2.5 text-gray-500">
           <a href="#" className="w-8 h-8 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center hover:bg-[#DA291C] hover:border-[#DA291C] hover:text-white transition-colors shadow-sm cursor-pointer"><Facebook size={14} fill="currentColor" /></a>
           <a href="#" className="w-8 h-8 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center hover:bg-[#DA291C] hover:border-[#DA291C] hover:text-white transition-colors shadow-sm cursor-pointer"><Twitter size={14} fill="currentColor" /></a>
           <a href="#" className="w-8 h-8 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center hover:bg-[#DA291C] hover:border-[#DA291C] hover:text-white transition-colors shadow-sm cursor-pointer"><Instagram size={14} /></a>
        </div>
        <p className="text-[10px] text-gray-400 font-medium tracking-wide">
          © {new Date().getFullYear()} McDonald's. All Rights Reserved. 
          <span className="text-[#DA291C] font-black italic normal-case ml-1 font-heading text-[11px]">i'm lovin' it</span>
        </p>
      </div>

      {/* Footer links */}
      <div className="w-full lg:w-[20%] shrink-0 flex flex-col items-center lg:items-end justify-center h-full gap-2.5 pr-1">
        <div className="flex flex-wrap justify-center lg:justify-end gap-3 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
          <a href="#" className="hover:text-[#DA291C] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#DA291C] transition-colors">Terms</a>
          <a href="#" className="hover:text-[#DA291C] transition-colors">Careers</a>
        </div>
        <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-[9px] font-black px-4 py-2 rounded-full border border-gray-200 uppercase tracking-widest transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer group">
          <Map size={12} className="text-[#DA291C] group-hover:text-black transition-colors"/> Find Nearest
        </button>
      </div>
    </footer>
  )
}
