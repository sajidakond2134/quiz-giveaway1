
import React, { useState, useEffect } from 'react';
import { QUESTIONS } from '../constants';
import { Timer, CheckCircle2, ChevronRight } from 'lucide-react';

interface QuizProps {
  onComplete: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    if (timeLeft <= 0) {
      handleComplete();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    let score = 0;
    QUESTIONS.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        score++;
      }
    });
    onComplete(score);
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-3xl mx-auto p-4 py-10">
      <div className="flex items-center justify-between mb-8 bg-white p-4 rounded-xl border border-pink-100 shadow-sm">
        <div className="flex items-center gap-2">
          <Timer className="text-[#e2136e] w-5 h-5" />
          <span className={`font-mono text-xl font-bold ${timeLeft < 30 ? 'text-red-600 animate-pulse' : 'text-[#e2136e]'}`}>
            {formatTime(timeLeft)}
          </span>
        </div>
        <div className="text-slate-500 font-medium">
          প্রশ্ন: {currentQuestionIndex + 1} / {QUESTIONS.length}
        </div>
      </div>

      <div className="w-full h-3 bg-white rounded-full mb-10 overflow-hidden border border-pink-100">
        <div 
          className="h-full bg-[#e2136e] transition-all duration-300" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-10 border border-pink-100 shadow-xl min-h-[400px] flex flex-col">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-slate-800 leading-relaxed">
          {currentQuestion.question}
        </h2>

        <div className="grid grid-cols-1 gap-4 flex-grow">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              className={`p-5 rounded-2xl border-2 text-left text-lg font-medium transition-all flex items-center justify-between group
                ${answers[currentQuestionIndex] === idx 
                  ? 'bg-pink-50 border-[#e2136e] text-[#e2136e]' 
                  : 'bg-white border-slate-100 text-slate-600 hover:border-pink-300 hover:bg-pink-50/30'
                }`}
            >
              <span>{option}</span>
              {answers[currentQuestionIndex] === idx && (
                <CheckCircle2 className="w-6 h-6 text-[#e2136e]" />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={answers[currentQuestionIndex] === undefined}
          className={`mt-10 flex items-center justify-center gap-2 py-4 px-8 rounded-xl font-bold text-lg transition-all
            ${answers[currentQuestionIndex] === undefined
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-[#e2136e] text-white hover:bg-[#c80e5f] active:scale-95 shadow-md shadow-pink-200'
            }`}
        >
          {currentQuestionIndex === QUESTIONS.length - 1 ? 'কুইজ শেষ করুন' : 'পরবর্তী প্রশ্ন'}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Quiz;
