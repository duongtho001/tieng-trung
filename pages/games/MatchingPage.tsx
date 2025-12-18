
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockLessons } from '../../data/mockLessons';
import GameSummary from '../../components/GameSummary';

interface MatchItem {
  id: string;
  text: string;
  type: 'hanzi' | 'meaning';
}

const MatchingPage: React.FC = () => {
  const { lessonId } = useParams();
  const lesson = mockLessons.find(l => l.id === lessonId);
  
  const [items, setItems] = useState<MatchItem[]>([]);
  const [selected, setSelected] = useState<MatchItem | null>(null);
  const [matches, setMatches] = useState<Set<string>>(new Set());
  const [isDone, setIsDone] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (lesson) {
      const hanziItems: MatchItem[] = lesson.words.map(w => ({ id: w.id, text: w.hanzi, type: 'hanzi' }));
      const meaningItems: MatchItem[] = lesson.words.map(w => ({ id: w.id, text: w.meaning, type: 'meaning' }));
      
      const combined = [...hanziItems, ...meaningItems].sort(() => Math.random() - 0.5);
      setItems(combined);
    }
  }, [lesson]);

  const handleSelect = (item: MatchItem) => {
    if (matches.has(item.id)) return;
    
    if (!selected) {
      setSelected(item);
    } else {
      if (selected.id === item.id && selected.type !== item.type) {
        // Correct match
        const newMatches = new Set(matches);
        newMatches.add(item.id);
        setMatches(newMatches);
        setScore(score + 1);
        setSelected(null);

        if (newMatches.size === lesson?.words.length) {
          setIsDone(true);
        }
      } else {
        // Incorrect
        setSelected(item);
      }
    }
  };

  if (isDone) {
    return <GameSummary score={score} total={lesson?.words.length || 0} missedWords={[]} xpGained={score * 10} />;
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-8">
        <Link to="/dashboard" className="text-slate-500 hover:text-indigo-600 font-medium">
          <i className="fa-solid fa-times mr-2"></i> Thoát
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-slate-400">Tiến độ:</span>
          <div className="w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
             <div 
               className="h-full bg-emerald-500 transition-all" 
               style={{ width: `${(matches.size / (lesson?.words.length || 1)) * 100}%` }}
             ></div>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-slate-800 text-center mb-10">Ghép Hán tự với nghĩa tương ứng</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {items.map((item, idx) => {
          const isMatched = matches.has(item.id);
          const isSelected = selected === item;

          return (
            <button
              key={`${item.id}-${item.type}-${idx}`}
              onClick={() => handleSelect(item)}
              disabled={isMatched}
              className={`
                h-24 rounded-2xl border-2 transition-all p-4 flex items-center justify-center font-bold text-center
                ${isMatched ? 'bg-emerald-50 border-emerald-500 text-emerald-600 opacity-60' : 
                  isSelected ? 'bg-indigo-50 border-indigo-600 text-indigo-700 shadow-lg shadow-indigo-100' :
                  'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'}
                ${item.type === 'hanzi' ? 'text-2xl hanzi-font' : 'text-sm'}
              `}
            >
              {isMatched ? <i className="fa-solid fa-check"></i> : item.text}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MatchingPage;
