
import React from 'react';
import { Trophy, Calendar, ShieldCheck, Gift } from 'lucide-react';

const WinnerSelection: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-white border-y border-pink-100">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-800">🏆 বিজয়ী নির্বাচন প্রক্রিয়া</h2>
          <div className="w-24 h-1.5 bg-[#e2136e] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center">
                <Trophy className="text-[#e2136e] w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-slate-800">লাকি ড্র পদ্ধতি</h4>
                <p className="text-slate-600">যারা কুইজে অন্তত ৮০% নম্বর পাবেন, তাদের মধ্য থেকে লটারির মাধ্যমে ১ জন ভাগ্যবান বিজয়ী নির্বাচন করা হবে।</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center">
                <Gift className="text-[#e2136e] w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-slate-800">পুরস্কার বিতরণ</h4>
                <p className="text-slate-600">বিজয়ীকে সরাসরি ১০,০০০ টাকা প্রদান করা হবে (বিকাশ/নগদ/ব্যাংক ট্রান্সফার)।</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center">
                <Calendar className="text-[#e2136e] w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-slate-800">ফলাফল ঘোষণা</h4>
                <p className="text-slate-600">আগামী ৩০শে নভেম্বর ২০২৪ তারিখে আমাদের ফেসবুক পেজে এবং টেলিগ্রাম গ্রুপে লাইভে ফলাফল ঘোষণা করা হবে।</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center">
                <ShieldCheck className="text-[#e2136e] w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 text-slate-800">স্বচ্ছতা ও প্রমাণ</h4>
                <p className="text-slate-600">পুরস্কার প্রদানের স্ক্রিনশট এবং বিজয়ীর সংক্ষিপ্ত ভিডিও আমাদের গ্রুপে শেয়ার করা হবে যাতে স্বচ্ছতা নিশ্চিত হয়।</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WinnerSelection;
