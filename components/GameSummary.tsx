
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Word } from '../types';
import { gemini } from '../services/geminiService';

interface GameSummaryProps {
  score: number;
  total: number;
  missedWords: Word[];
  xpGained: number;
}

const GameSummary: React.FC<GameSummaryProps> = ({ score, total, missedWords, xpGained }) => {
  const [aiFeedback, setAiFeedback] = useState<string>('Analyzing your performance...');
  const accuracy = Math.round((score / total) * 100);

  useEffect(() => {
    const fetchFeedback = async () => {
      const feedback = await gemini.getAiFeedback(missedWords.map(w => w.hanzi));
      setAiFeedback(feedback);
    };
    fetchFeedback();
  }, [missedWords]);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-3xl border border-slate-200 shadow-xl text-center">
      <div className="mb-8">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
          <i className="fa-solid fa-trophy"></i>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900">Thử thách hoàn tất!</h2>
        <p className="text-slate-500 mt-2">Bạn đã làm rất tốt hôm nay.</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="p-4 bg-indigo-50 rounded-2xl">
          <span className="block text-xs text-indigo-400 font-bold uppercase mb-1">Độ chính xác</span>
          <span className="text-2xl font-bold text-indigo-600">{accuracy}%</span>
        </div>
        <div className="p-4 bg-emerald-50 rounded-2xl">
          <span className="block text-xs text-emerald-400 font-bold uppercase mb-1">XP Nhận được</span>
          <span className="text-2xl font-bold text-emerald-600">+{xpGained}</span>
        </div>
        <div className="p-4 bg-orange-50 rounded-2xl">
          <span className="block text-xs text-orange-400 font-bold uppercase mb-1">Tổng điểm</span>
          <span className="text-2xl font-bold text-orange-600">{score}/{total}</span>
        </div>
      </div>

      {missedWords.length > 0 && (
        <div className="mb-8 text-left">
          <h3 className="font-bold text-slate-800 mb-3">Cần ôn tập thêm:</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {missedWords.map(w => (
              <span key={w.id} className="px-3 py-1 bg-red-50 text-red-600 rounded-lg text-sm font-medium">
                {w.hanzi} ({w.pinyin})
              </span>
            ))}
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 italic text-slate-600 text-sm">
            <span className="font-bold text-indigo-600 not-italic block mb-1">🤖 AI Gợi ý:</span>
            {aiFeedback}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          to="/dashboard" 
          className="flex-1 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
        >
          Trở về Dashboard
        </Link>
        <button 
          onClick={() => window.location.reload()}
          className="flex-1 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all"
        >
          Chơi lại
        </button>
      </div>
    </div>
  );
};

export default GameSummary;
