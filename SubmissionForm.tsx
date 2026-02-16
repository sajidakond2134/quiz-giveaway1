
import React, { useState } from 'react';
import { UserSubmission } from '../types';
import { Send, Loader2 } from 'lucide-react';

interface SubmissionFormProps {
  score: number;
  referralCount: number;
  bonusEntries: boolean;
  onSubmit: (submission: UserSubmission) => Promise<void>;
}

const SubmissionForm: React.FC<SubmissionFormProps> = ({ score, referralCount, bonusEntries, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    telegram: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setError('দয়া করে নাম এবং ইমেইল প্রদান করুন।');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      await onSubmit({
        ...formData,
        score,
        referralCount,
        bonusEntries
      });
    } catch (err: any) {
      setError(err.message || 'সাবমিট করতে সমস্যা হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-pink-100 shadow-2xl max-w-2xl mx-auto my-12">
      <h3 className="text-2xl font-bold mb-6 text-center text-slate-800">আপনার তথ্য জমা দিন</h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-slate-500 text-sm font-medium mb-2 ml-1">আপনার নাম *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full bg-pink-50 border border-pink-100 rounded-2xl py-4 px-6 text-slate-900 focus:border-[#e2136e] focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all"
            placeholder="পুরো নাম লিখুন"
          />
        </div>

        <div>
          <label className="block text-slate-500 text-sm font-medium mb-2 ml-1">ইমেইল ঠিকানা *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full bg-pink-50 border border-pink-100 rounded-2xl py-4 px-6 text-slate-900 focus:border-[#e2136e] focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all"
            placeholder="example@mail.com"
          />
        </div>

        <div>
          <label className="block text-slate-500 text-sm font-medium mb-2 ml-1">টেলিগ্রাম ইউজারনেম (ঐচ্ছিক)</label>
          <input
            type="text"
            value={formData.telegram}
            onChange={(e) => setFormData({...formData, telegram: e.target.value})}
            className="w-full bg-pink-50 border border-pink-100 rounded-2xl py-4 px-6 text-slate-900 focus:border-[#e2136e] focus:outline-none focus:ring-2 focus:ring-pink-200 transition-all"
            placeholder="@username"
          />
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-bold">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#e2136e] text-white font-bold py-5 px-10 rounded-2xl text-xl flex items-center justify-center gap-3 hover:bg-[#c80e5f] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-pink-200"
        >
          {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
          গবেষণায় অংশ নিন ও সাবমিট করুন
        </button>

        <p className="text-center text-slate-400 text-xs">
          * লাল চিহ্নিত ঘরগুলো পূরণ করা বাধ্যতামূলক।
        </p>
      </div>
    </form>
  );
};

export default SubmissionForm;
