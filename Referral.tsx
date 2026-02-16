
import React, { useState, useEffect } from 'react';
import { Copy, Share2, Users, CheckCircle } from 'lucide-react';

interface ReferralProps {
  userId: string;
}

const Referral: React.FC<ReferralProps> = ({ userId }) => {
  const [copied, setCopied] = useState(false);
  const [refCount, setRefCount] = useState(0);
  const referralLink = `${window.location.origin}/?ref=${userId}`;

  useEffect(() => {
    // Simulate referral increment if URL contains ref
    const params = new URLSearchParams(window.location.search);
    if (params.get('ref')) {
      const storedRef = localStorage.getItem('mock_ref_count') || '0';
      const newCount = parseInt(storedRef) + 1;
      localStorage.setItem('mock_ref_count', newCount.toString());
      setRefCount(newCount);
    } else {
      setRefCount(parseInt(localStorage.getItem('mock_ref_count') || '0'));
    }
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isComplete = refCount >= 5;

  return (
    <div className="bg-white p-6 rounded-3xl border border-pink-100 shadow-xl max-w-2xl mx-auto my-8 relative overflow-hidden">
      {isComplete && (
        <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-1 rounded-full font-bold text-xs flex items-center gap-1">
          <CheckCircle className="w-3 h-3" />
          BONUS ACTIVE
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-pink-100 rounded-lg">
          <Users className="text-[#e2136e] w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-slate-800">বন্ধুদের শেয়ার করুন</h3>
      </div>
      
      <p className="text-slate-600 mb-6">
        কুইজটি শেষ করতে অন্তত ৫ জন বন্ধুকে শেয়ার করুন ! ৫ জন বন্ধু যুক্ত হলে আপনি স্পেশাল লাকি ড্র তে অগ্রাধিকার পাবেন।
      </p>

      <div className="bg-pink-50 rounded-2xl p-4 mb-6 border border-pink-100 flex flex-col md:flex-row items-center gap-4">
        <div className="flex-grow overflow-hidden text-ellipsis whitespace-nowrap text-pink-900 font-mono text-sm w-full md:w-auto">
          {referralLink}
        </div>
        <button
          onClick={copyToClipboard}
          className={`w-full md:w-auto flex items-center justify-center gap-2 py-2 px-6 rounded-xl font-bold transition-all
            ${copied ? 'bg-green-600 text-white' : 'bg-[#e2136e] hover:bg-[#c80e5f] text-white'}`}
        >
          {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied' : 'লিংক কপি'}
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm font-bold">
          <span className="text-slate-500">Referral Count</span>
          <span className={`${isComplete ? 'text-green-600' : 'text-[#e2136e]'}`}>
            {refCount} / 5
          </span>
        </div>
        <div className="h-2 bg-pink-100 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${isComplete ? 'bg-green-500' : 'bg-[#e2136e]'}`}
            style={{ width: `${Math.min((refCount / 5) * 100, 100)}%` }}
          />
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <button 
          onClick={() => window.open(`https://wa.me/?text=Check this quiz: ${referralLink}`, '_blank')}
          className="inline-flex items-center gap-2 text-[#e2136e] font-bold hover:underline"
        >
          <Share2 className="w-4 h-4" />
          WhatsApp এ শেয়ার করুন
        </button>
      </div>
    </div>
  );
};

export default Referral;
