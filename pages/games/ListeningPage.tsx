
import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockLessons } from '../../data/mockLessons';
import { Word } from '../../types';
import GameSummary from '../../components/GameSummary';

const ListeningPage: React.FC = () => {
  const { lessonId } = useParams();
  const lesson = mockLessons.find(l => l.id === lessonId);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<Word[]>([]);
  const [score, setScore] = useState(0);
  const [missedWords, setMissedWords] = useState<Word[]>([]);
  const [isDone, setIsDone] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const generateOptions = useCallback((correctWord: Word) => {
    if (!lesson) return [];
    const others = lesson.words.filter(w => w.id !== correctWord.id);
    const shuffledOthers = [...others].sort(() => Math.random() - 0.5).slice(0, 3);
    return [correctWord, ...shuffledOthers].sort(() => Math.random() - 0.5);
  }, [lesson]);

  useEffect(() => {
    if (lesson && lesson.words[currentIndex]) {
      setOptions(generateOptions(lesson.words[currentIndex]));
    }
  }, [currentIndex, lesson, generateOptions]);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    window.speechSynthesis.speak(utterance);
  };

  const currentWord = lesson?.words[currentIndex];

  const handleChoice = (word: Word) => {
    if (feedback) return;

    if (word.id === currentWord?.id) {
      setScore(prev => prev + 1);
      setFeedback('correct');
    } else {
      if (currentWord) setMissedWords(prev => [...prev, currentWord]);
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < (lesson?.words.length || 0) - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setIsDone(true);
      }
    }, 1000);
  };

  if (!lesson) return <div>Lesson not found</div>;

  if (isDone) {
    return <GameSummary score={score} total={lesson.words.length} missedWords={missedWords} xpGained={score * 15} />;
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 text-center">
      <div className="flex justify-between items-center mb-12">
        <Link to="/dashboard" className="text-slate-500 hover:text-indigo-600 font-medium">
          <i className="fa-solid fa-times"></i>
        </Link>
        <div className="flex-1 mx-8 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-orange-500 transition-all duration-300" 
            style={{ width: `${((currentIndex + 1) / lesson.words.length) * 100}%` }}
          ></div>
        </div>
        <span className="text-sm font-bold text-slate-400">{currentIndex + 1}/{lesson.words.length}</span>
      </div>

      <div className="mb-12">
        <button 
          onClick={() => currentWord && speak(currentWord.hanzi)}
          className="w-32 h-32 bg-indigo-600 text-white rounded-full flex items-center justify-center text-4xl shadow-xl hover:scale-105 active:scale-95 transition-all mx-auto"
        >
          <i className="fa-solid fa-volume-high"></i>
        </button>
        <p className="mt-4 text-slate-500 font-medium">Nghe và chọn Hán tự đúng</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {options.map(opt => (
          <button
            key={opt.id}
            onClick={() => handleChoice(opt)}
            disabled={feedback !== null}
            className={`
              py-6 px-4 rounded-2xl border-2 font-bold text-2xl transition-all hanzi-font
              ${feedback === 'correct' && opt.id === currentWord?.id ? 'bg-emerald-50 border-emerald-500 text-emerald-600' :
                feedback === 'wrong' && opt.id !== currentWord?.id ? 'bg-red-50 border-red-500 text-red-600' :
                'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-slate-50'}
            `}
          >
            {opt.hanzi}
          </button>
        ))}
      </div>

      {feedback && (
        <div className={`mt-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 ${feedback === 'correct' ? 'text-emerald-600' : 'text-red-600'}`}>
          <i className={`fa-solid ${feedback === 'correct' ? 'fa-circle-check' : 'fa-circle-xmark'}`}></i>
          {feedback === 'correct' ? 'Chính xác!' : 'Chưa đúng rồi...'}
        </div>
      )}
    </div>
  );
};

export default ListeningPage;
