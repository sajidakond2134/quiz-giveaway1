
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-4 border-t border-pink-100 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <div className="text-2xl font-bold mb-2 text-[#e2136e]">Bangla Quiz Giveaway</div>
          <p className="text-slate-500 text-sm max-w-sm">
            এই কুইজটি একটি প্রমোショナル ক্যাম্পেইন। সকল নিয়ম মেনে স্বচ্ছতার সাথে বিজয়ী নির্বাচন করা হবে।
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-500">
          <a href="#terms" className="hover:text-[#e2136e] transition-colors">Terms & Conditions</a>
          <a href="#privacy" className="hover:text-[#e2136e] transition-colors">Privacy Policy</a>
          <a href="#about" className="hover:text-[#e2136e] transition-colors">About Us</a>
          <a href="#support" className="hover:text-[#e2136e] transition-colors">Support</a>
        </div>
      </div>
      
      <div className="mt-12 text-center text-slate-400 text-xs px-4">
        &copy; {new Date().getFullYear()} Bangla Quiz Team. All Rights Reserved. 
        <br />
        Disclaimer: This platform is for promotional and entertainment purposes only. No purchase necessary.
      </div>
    </footer>
  );
};

export default Footer;
