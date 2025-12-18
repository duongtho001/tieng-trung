
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Chinh phục <span className="text-indigo-600">Tiếng Trung</span><br />theo cách mới
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
          Biến việc học Hán tự thành một cuộc phiêu lưu thú vị với Hanzi Quest. 
          Gamified flashcards, trò chơi tương tác và AI hỗ trợ ghi nhớ.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/register" 
            className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            Bắt đầu miễn phí
          </Link>
          <Link 
            to="/login" 
            className="px-8 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
          >
            Đăng nhập
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4 text-xl">
              <i className="fa-solid fa-gamepad"></i>
            </div>
            <h3 className="text-xl font-bold mb-2">Học bằng Game</h3>
            <p className="text-slate-500">Ghi nhớ từ vựng qua các thử thách ghép cặp và nghe chọn đầy kịch tính.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-lg flex items-center justify-center mb-4 text-xl">
              <i className="fa-solid fa-brain"></i>
            </div>
            <h3 className="text-xl font-bold mb-2">AI Mnemonics</h3>
            <p className="text-slate-500">Sử dụng sức mạnh của Gemini AI để tạo ra các mẹo ghi nhớ Hán tự cá nhân hóa.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-4 text-xl">
              <i className="fa-solid fa-chart-line"></i>
            </div>
            <h3 className="text-xl font-bold mb-2">Theo dõi tiến độ</h3>
            <p className="text-slate-500">Hệ thống cấp độ và bảng thành tích giúp bạn luôn duy trì động lực học mỗi ngày.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
