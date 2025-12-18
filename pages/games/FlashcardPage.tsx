
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockLessons } from '../../data/mockLessons';
import { Word } from '../../types';
import { gemini } from '../../services/geminiService';

const FlashcardPage: React.FC = () => {
  const { lessonId } = useParams();
  const lesson = mockLessons.find(l => l.id === lessonId);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [learnedWords, setLearnedWords] = useState<Set<string>>(new Set());
  const [isDone, setIsDone] = useState(false);
  const [aiMnemonic, setAiMnemonic] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  if (!lesson) return <div className="p-10 text-center">Lesson not found.</div>;

  const currentWord = lesson.words[currentIndex];

  const toggleFlip = () => setIsFlipped(!isFlipped);

  const handleNext = () => {
    if (currentIndex < lesson.words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
      setAiMnemonic(null);
    } else {
      setIsDone(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
      setAiMnemonic(null);
    }
  };

  const markLearned = () => {
    const updated = new Set(learnedWords);
    updated.add(currentWord.id);
    setLearnedWords(updated);
    handleNext();
  };

  const fetchAiMnemonic = async () => {
    setLoadingAi(true);
    const mnemonic = await gemini.getMnemonic(currentWord.hanzi, currentWord.pinyin, currentWord.meaning);
    setAiMnemonic(mnemonic);
    setLoadingAi(false);
  };

  if (isDone) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="text-center bg-white p-12 rounded-3xl border border-slate-200 shadow-xl">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
            <i className="fa-solid fa-check"></i>
          </div>
          <h2 className="text-3xl font-bold mb-4">Hoàn thành bài học!</h2>
          <p className="text-slate-500 mb-8">Bạn đã xem qua tất cả {lesson.words.length} từ vựng.</p>
          <Link 
            to="/dashboard" 
            className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all inline-block"
          >
            Quay lại Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-8">
        <Link to="/dashboard" className="text-slate-500 hover:text-indigo-600 font-medium">
          <i className="fa-solid fa-arrow-left mr-2"></i> Quay lại
        </Link>
        <div className="flex-1 mx-4">
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-600 transition-all duration-300" 
              style={{ width: `${((currentIndex + 1) / lesson.words.length) * 100}%` }}
            ></div>
          </div>
        </div>
        <span className="text-sm font-bold text-slate-400">{currentIndex + 1} / {lesson.words.length}</span>
      </div>

      <div 
        onClick={toggleFlip}
        className="relative w-full max-w-sm h-96 cursor-pointer preserve-3d transition-transform duration-500"
        style={{ perspective: '1000px' }}
      >
        <div 
          className={`absolute inset-0 w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
          style={{ 
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Front */}
          <div className="absolute inset-0 w-full h-full bg-white rounded-3xl border-2 border-slate-200 shadow-xl flex flex-col items-center justify-center p-8 backface-hidden">
            <span className="hanzi-font text-8xl md:text-9xl text-slate-800 font-bold mb-4">{currentWord.hanzi}</span>
            <span className="text-slate-400 text-sm mt-4 italic">Click to flip</span>
          </div>
          
          {/* Back */}
          <div 
            className="absolute inset-0 w-full h-full bg-indigo-600 rounded-3xl border-2 border-indigo-700 shadow-xl flex flex-col items-center justify-center p-8 backface-hidden"
            style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
          >
            <span className="text-white text-3xl font-bold mb-2">{currentWord.pinyin}</span>
            <h3 className="text-white/90 text-2xl mb-6">{currentWord.meaning}</h3>
            
            <div className="mt-4 p-4 bg-white/10 rounded-xl w-full text-center">
               <p className="text-white/80 text-sm italic">
                 {aiMnemonic || currentWord.mnemonics || "Tap below to get AI memory trick"}
               </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-4 justify-center w-full max-w-sm">
        <button 
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="p-4 bg-white text-slate-400 rounded-xl border border-slate-200 hover:text-indigo-600 hover:border-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button 
          onClick={markLearned}
          className="flex-grow py-4 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100"
        >
          Đã thuộc từ này
        </button>
        <button 
          onClick={handleNext}
          className="p-4 bg-white text-slate-400 rounded-xl border border-slate-200 hover:text-indigo-600 hover:border-indigo-200 transition-all"
        >
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>

      <button 
        onClick={(e) => { e.stopPropagation(); fetchAiMnemonic(); }}
        disabled={loadingAi}
        className="mt-6 text-indigo-600 font-bold text-sm flex items-center gap-2 hover:underline disabled:opacity-50"
      >
        <i className={`fa-solid fa-wand-magic-sparkles ${loadingAi ? 'animate-spin' : ''}`}></i>
        {loadingAi ? 'AI đang suy nghĩ...' : 'Tạo mẹo ghi nhớ bằng AI'}
      </button>
    </div>
  );
};

export default FlashcardPage;
