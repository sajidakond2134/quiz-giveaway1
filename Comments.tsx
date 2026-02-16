
import React, { useState } from 'react';
import { DEMO_COMMENTS } from '../constants';
import { MessageSquare, ThumbsUp } from 'lucide-react';

const Comments: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(5);

  const loadMore = () => {
    setVisibleCount(prev => prev + 10);
  };

  return (
    <section className="py-16 px-4 bg-pink-50/50">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <MessageSquare className="text-[#e2136e] w-6 h-6" />
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">মন্তব্য সমূহ ({DEMO_COMMENTS.length})</h2>
          <span className="text-xs bg-pink-100 text-[#e2136e] px-2 py-1 rounded border border-pink-200">Demo</span>
        </div>

        <div className="space-y-6 mb-12">
          {DEMO_COMMENTS.slice(0, visibleCount).map((comment) => (
            <div key={comment.id} className="bg-white p-5 rounded-2xl border border-pink-100 flex gap-4 transition-all hover:shadow-md">
              <img 
                src={comment.avatar} 
                alt={comment.user} 
                className="w-12 h-12 rounded-full border-2 border-pink-50"
              />
              <div className="flex-grow">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-[#e2136e]">{comment.user}</h4>
                  <span className="text-xs text-slate-400">{comment.time}</span>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-3">
                  {comment.text}
                </p>
                <button className="flex items-center gap-1 text-xs text-slate-400 hover:text-[#e2136e] transition-colors">
                  <ThumbsUp className="w-3 h-3" />
                  Like
                </button>
              </div>
            </div>
          ))}
        </div>

        {visibleCount < DEMO_COMMENTS.length && (
          <div className="text-center">
            <button
              onClick={loadMore}
              className="py-3 px-10 rounded-xl bg-white border border-pink-200 text-[#e2136e] font-bold hover:bg-pink-50 transition-colors shadow-sm"
            >
              আরো দেখুন
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Comments;
