
import React from 'react';
import { Link } from 'react-router-dom';
import { mockLessons } from '../data/mockLessons';
import { UserStats } from '../types';

interface DashboardProps {
  user: {
    name: string;
    stats: UserStats;
  };
}

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Chào mừng trở lại, {user.name}! 👋</h1>
        <p className="text-slate-500">Hôm nay bạn muốn chinh phục Hán tự nào?</p>
      </header>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-slate-400 text-sm font-medium">Kinh nghiệm</span>
          <p className="text-2xl font-bold text-indigo-600">{user.stats.xp} XP</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-slate-400 text-sm font-medium">Chuỗi ngày</span>
          <p className="text-2xl font-bold text-orange-500">🔥 {user.stats.streak} ngày</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-slate-400 text-sm font-medium">Đã học</span>
          <p className="text-2xl font-bold text-emerald-600">{user.stats.wordsLearned} từ</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-slate-400 text-sm font-medium">Độ chính xác</span>
          <p className="text-2xl font-bold text-violet-600">{user.stats.accuracy}%</p>
        </div>
      </section>

      {/* Lessons Section */}
      <section>
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Lộ trình học tập</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockLessons.map(lesson => (
            <div key={lesson.id} className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-indigo-300 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold mb-2">
                    {lesson.level}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="text-slate-500 text-sm mt-1">{lesson.description}</p>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 text-xs">{lesson.words.length} từ vựng</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-6">
                <Link 
                  to={`/game/flashcard/${lesson.id}`}
                  className="flex-1 min-w-[120px] py-3 bg-slate-50 text-slate-700 rounded-xl font-bold text-sm text-center hover:bg-indigo-50 hover:text-indigo-600 border border-slate-100 transition-all flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-layer-group"></i> Flashcard
                </Link>
                <Link 
                  to={`/game/matching/${lesson.id}`}
                  className="flex-1 min-w-[120px] py-3 bg-slate-50 text-slate-700 rounded-xl font-bold text-sm text-center hover:bg-emerald-50 hover:text-emerald-600 border border-slate-100 transition-all flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-puzzle-piece"></i> Ghép từ
                </Link>
                <Link 
                  to={`/game/listening/${lesson.id}`}
                  className="flex-1 min-w-[120px] py-3 bg-slate-50 text-slate-700 rounded-xl font-bold text-sm text-center hover:bg-orange-50 hover:text-orange-600 border border-slate-100 transition-all flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-ear-listen"></i> Nghe chọn
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
