
import React, { useState } from 'react';
import { Send, Twitter, CheckCircle2 } from 'lucide-react';

interface EngagementProps {
  onBonusEarned: () => void;
}

const Engagement: React.FC<EngagementProps> = ({ onBonusEarned }) => {
  const [telegramDone, setTelegramDone] = useState(false);
  const [twitterDone, setTwitterDone] = useState(false);

  const handleTelegram = () => {
    window.open('https://t.me/mrdravix', '_blank');
    setTelegramDone(true);
    if (twitterDone) onBonusEarned();
  };

  const handleTwitter = () => {
    window.open('https://x.com/MrDravix', '_blank');
    setTwitterDone(true);
    if (telegramDone) onBonusEarned();
  };

  const allDone = telegramDone && twitterDone;

  return (
    <div className="bg-white p-6 rounded-3xl border border-pink-100 shadow-xl max-w-2xl mx-auto my-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-pink-100 rounded-lg">
          <Send className="text-[#e2136e] w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-slate-800">অতিরিক্ত বোনাস এন্ট্রি পান!</h3>
      </div>
      
      <p className="text-slate-600 mb-6">
        আমাদের Telegram চ্যানেলে যুক্ত হলে এবং Twitter ফলো করলে পাবেন অতিরিক্ত বোনাস এন্ট্রি! এটি আপনার জেতার সম্ভাবনা বাড়িয়ে দিবে।
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleTelegram}
          className={`flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-bold transition-all
            ${telegramDone ? 'bg-green-50 border-2 border-green-500 text-green-600' : 'bg-[#e2136e] hover:bg-[#c80e5f] text-white shadow-lg shadow-pink-200'}`}
        >
          {telegramDone ? <CheckCircle2 className="w-5 h-5" /> : <Send className="w-5 h-5" />}
          Join Telegram
        </button>
        
        <button
          onClick={handleTwitter}
          className={`flex-1 flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-bold transition-all
            ${twitterDone ? 'bg-green-50 border-2 border-green-500 text-green-600' : 'bg-slate-800 text-white hover:bg-slate-700 shadow-lg'}`}
        >
          {twitterDone ? <CheckCircle2 className="w-5 h-5" /> : <Twitter className="w-5 h-5" />}
          Follow Twitter
        </button>
      </div>

      {allDone && (
        <div className="mt-6 p-3 bg-green-50 border border-green-500/30 rounded-xl text-green-600 text-center font-bold flex items-center justify-center gap-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          Bonus Entry Earned ✅
        </div>
      )}
    </div>
  );
};

export default Engagement;
