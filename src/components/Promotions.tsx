import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Smartphone, CheckCircle2 } from 'lucide-react';

function DealsBanner() {
  const [timeLeft, setTimeLeft] = useState(86399);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, []);

  const h = Math.floor(timeLeft / 3600).toString().padStart(2, '0');
  const m = Math.floor((timeLeft % 3600) / 60).toString().padStart(2, '0');
  const s = (timeLeft % 60).toString().padStart(2, '0');

  return (
    <div className="bg-[#DA291C] rounded-2xl p-5 text-white flex flex-col shrink-0 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="absolute right-[-10%] top-[-10%] w-32 h-32 bg-white opacity-[0.08] rounded-full blur-xl pointer-events-none"></div>
      
      <div className="flex justify-between items-start relative z-10">
        <span className="text-[9px] font-black bg-white text-[#DA291C] px-2 py-0.5 rounded italic uppercase shadow-sm tracking-widest leading-none">Limited Time</span>
        <div className="text-right flex flex-col items-end">
          <p className="text-[9px] opacity-90 uppercase tracking-widest font-bold">Ends In</p>
          <div className="font-mono font-bold text-xs tracking-wider bg-black/20 px-2 py-0.5 rounded mt-0.5 shadow-inner">
            {h}:{m}:{s}
          </div>
        </div>
      </div>
      
      <h3 className="text-3xl font-black italic mt-3 leading-[1.05] uppercase relative z-10 text-white drop-shadow-sm w-[75%]">
        2 for $5<br/>Mix & Match
      </h3>
      <p className="text-[11px] mt-2 opacity-95 relative z-10 font-medium leading-tight">Today only. Choose your faves and save big on every bite.</p>
      
      <button className="mt-4 bg-[#FFC72C] text-[#141414] py-2 rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm hover:bg-white transition-colors relative z-10 cursor-pointer">
        Grab the Deal
      </button>
    </div>
  );
}

function RewardsSection() {
  const steps = [
    { title: "Order", desc: "Use the app or scan your code." },
    { title: "Earn Points", desc: "Get 100 points for every $1." },
    { title: "Get Free Food", desc: "Redeem points for favorites." }
  ];

  return (
    <div className="bg-white rounded-2xl p-5 flex flex-col border border-gray-100 shrink-0 shadow-sm relative overflow-hidden">
      <h3 className="font-black italic text-[14px] mb-4 tracking-wide text-gray-900 uppercase">Earn Rewards</h3>
      <div className="space-y-4">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-3 group">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[11px] shrink-0 transition-colors shadow-inner
              ${i === 2 ? 'bg-[#DA291C]/10 text-[#DA291C] group-hover:bg-[#DA291C] group-hover:text-white' : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'}`}>
              {i + 1}
            </div>
            <div>
              <p className={`text-[13px] font-bold leading-tight ${i === 2 ? 'text-[#DA291C]' : 'text-gray-900'}`}>{step.title}</p>
              <p className="text-[10px] text-gray-500 leading-tight mt-0.5 font-medium">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AppSection() {
  return (
    <div className="flex-1 bg-[#141414] rounded-2xl p-5 text-white flex flex-col relative overflow-hidden shrink-0 min-h-[180px] shadow-sm">
      <div className="relative z-10">
        <h3 className="text-[18px] font-black leading-tight italic uppercase mb-3 text-white">Order Faster<br/>With Our App</h3>
        <ul className="mt-2 space-y-2">
          {[
              'Exclusive daily deals',
              'Faster re-ordering',
              'Mobile payment support'
          ].map((item, i) => (
            <li key={i} className="text-[10px] flex items-center gap-2 font-medium text-gray-300">
              <span className="text-mcd-yellow text-[12px] leading-none">★</span> {item}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-2 w-full max-w-[200px]">
          <button className="bg-white text-black py-2 px-3 rounded-lg text-[10px] font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors cursor-pointer">
            <Smartphone size={14} className="opacity-70" /> App Store
          </button>
          <button className="border border-gray-600 text-white py-2 px-3 rounded-lg text-[10px] font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors cursor-pointer">
            <CheckCircle2 size={14} className="opacity-70" /> Google Play
          </button>
        </div>
      </div>
      <div className="absolute -right-4 -bottom-6 text-[120px] opacity-[0.15] transform -rotate-12 pointer-events-none select-none z-0">
        📱
      </div>
    </div>
  );
}

export function Promotions() {
  return (
    <>
      <DealsBanner />
      <RewardsSection />
      <AppSection />
    </>
  )
}
