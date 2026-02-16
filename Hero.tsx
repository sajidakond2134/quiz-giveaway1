
import React from 'react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4">
      <div className="relative mb-8">
        <div className="w-32 h-32 bg-[#e2136e] rounded-full flex items-center justify-center floating shadow-2xl">
           <span className="text-6xl">🎁</span>
        </div>
        <div className="absolute -top-4 -right-4 bg-white text-[#e2136e] px-3 py-1 rounded-full font-bold text-sm transform rotate-12 shadow-lg border-2 border-[#e2136e]">
          ১০,০০০৳
        </div>
      </div>
      
      <h1 className="text-4xl md:text-6xl font-extrabold text-[#e2136e] mb-6 leading-tight">
        🎉 সঠিক উত্তর দিয়ে জিতে নিন ১০,০০০ টাকা 👻
      </h1>
      
      <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mb-12">
        সহজ কুইজে অংশ নিন এবং আকর্ষণীয় পুরস্কার জিতুন! আপনি কি প্রস্তুত?
      </p>
      
      <button 
        onClick={onStart}
        className="glow-button bg-[#e2136e] text-white font-bold py-4 px-10 rounded-full text-xl hover:scale-105 transition-transform active:scale-95"
      >
        এখনই কুইজ শুরু করুন
      </button>
      
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl">
        <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
          <div className="text-[#e2136e] text-3xl mb-2">🧠</div>
          <h3 className="text-lg font-bold mb-1 text-slate-800">সহজ প্রশ্ন</h3>
          <p className="text-slate-500 text-sm">সাধারণ জ্ঞান ও গণিত বিষয়ক ১০টি প্রশ্ন</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
          <div className="text-[#e2136e] text-3xl mb-2">⏱️</div>
          <h3 className="text-lg font-bold mb-1 text-slate-800">৫ মিনিট সময়</h3>
          <p className="text-slate-500 text-sm">দ্রুত উত্তর দিয়ে তালিকায় এগিয়ে থাকুন</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm">
          <div className="text-[#e2136e] text-3xl mb-2">🏆</div>
          <h3 className="text-lg font-bold mb-1 text-slate-800">বড় পুরস্কার</h3>
          <p className="text-slate-500 text-sm">বিজয়ী পাবেন সরাসরি ১০,০০০ টাকা</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
