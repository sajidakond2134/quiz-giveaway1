
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Quiz from './components/Quiz';
import Engagement from './components/Engagement';
import Referral from './components/Referral';
import SubmissionForm from './components/SubmissionForm';
import WinnerSelection from './components/WinnerSelection';
import Comments from './components/Comments';
import Footer from './components/Footer';
import { mockFirebase } from './services/mockFirebase';
import { UserSubmission } from './types';
import confetti from 'canvas-confetti';
import { CheckCircle2, Award, ArrowLeft } from 'lucide-react';

enum AppState {
  HERO = 'hero',
  QUIZ = 'quiz',
  ENGAGEMENT = 'engagement',
  RESULT = 'result',
  SUBMITTED = 'submitted'
}

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.HERO);
  const [score, setScore] = useState(0);
  const [bonusEarned, setBonusEarned] = useState(false);
  const [userId] = useState(() => `USER_${Math.floor(Math.random() * 90000) + 10000}`);

  const startQuiz = () => setState(AppState.QUIZ);

  const completeQuiz = (finalScore: number) => {
    setScore(finalScore);
    setState(AppState.ENGAGEMENT);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmission = async (submission: UserSubmission) => {
    await mockFirebase.saveSubmission(submission);
    setState(AppState.SUBMITTED);
    if (score === 10) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#e2136e', '#ffffff', '#fce7f3']
      });
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 text-slate-900 selection:bg-[#e2136e] selection:text-white">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-[#e2136e] text-white shadow-md px-4 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-xl font-bold flex items-center gap-2">
            <div className="bg-white text-[#e2136e] px-2 py-0.5 rounded font-black text-xs">LIVE</div>
            Bangla Quiz
          </div>
          {state !== AppState.HERO && state !== AppState.SUBMITTED && (
             <button 
              onClick={() => setState(AppState.HERO)}
              className="text-pink-100 hover:text-white flex items-center gap-1 text-sm font-medium"
             >
               <ArrowLeft className="w-4 h-4" /> ফিরে যান
             </button>
          )}
        </div>
      </nav>

      <main>
        {state === AppState.HERO && <Hero onStart={startQuiz} />}

        {state === AppState.QUIZ && <Quiz onComplete={completeQuiz} />}

        {(state === AppState.ENGAGEMENT || state === AppState.RESULT) && (
          <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center p-4 bg-pink-100 rounded-full mb-4">
                <Award className="w-12 h-12 text-[#e2136e]" />
              </div>
              <h2 className="text-4xl font-bold mb-2 text-slate-800">অভিনন্দন! আপনি কুইজটি শেষ করেছেন।</h2>
              <p className="text-slate-600 text-xl">আপনার স্কোর: <span className="text-[#e2136e] font-bold">{score} / ১০</span></p>
            </div>

            <Engagement onBonusEarned={() => setBonusEarned(true)} />
            
            <Referral userId={userId} />

            <div className="text-center my-10">
               <button 
                onClick={() => setState(AppState.RESULT)}
                className="bg-[#e2136e] text-white font-bold py-4 px-12 rounded-2xl text-xl hover:bg-[#c80e5f] active:scale-95 transition-all shadow-lg"
               >
                 তথ্য জমা দিন
               </button>
            </div>

            {state === AppState.RESULT && (
              <SubmissionForm 
                score={score} 
                referralCount={mockFirebase.getReferralCount(userId)} 
                bonusEntries={bonusEarned}
                onSubmit={handleSubmission}
              />
            )}
          </div>
        )}

        {state === AppState.SUBMITTED && (
          <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
             <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8">
               <CheckCircle2 className="w-16 h-16 text-green-600" />
             </div>
             <h2 className="text-4xl font-bold mb-4 text-slate-800">সফলভাবে জমা হয়েছে!</h2>
             <p className="text-slate-600 text-xl max-w-lg mb-10 leading-relaxed">
               ধন্যবাদ! আপনার উত্তর আমাদের ডাটাবেসে সংরক্ষিত হয়েছে। ফলাফল ঘোষণার সময় আপনার সাথে ইমেইল বা টেলিগ্রামে যোগাযোগ করা হবে।
             </p>
             <button 
              onClick={() => setState(AppState.HERO)}
              className="py-4 px-10 rounded-xl bg-[#e2136e] hover:bg-[#c80e5f] text-white font-bold transition-all"
             >
               হোম পেজে ফিরে যান
             </button>
          </div>
        )}

        {/* Informational Sections */}
        <WinnerSelection />
        <Comments />
      </main>

      <Footer />
    </div>
  );
};

export default App;
