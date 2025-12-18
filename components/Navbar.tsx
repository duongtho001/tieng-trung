
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface NavbarProps {
  user: any;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-indigo-700 transition-colors">
                漢
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                Hanzi Quest
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/dashboard" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">
              Dashboard
            </Link>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-slate-900">{user.name}</span>
                <span className="text-xs text-indigo-500 font-bold">LVL {Math.floor(user.stats.xp / 100) + 1}</span>
              </div>
              <button 
                onClick={() => { onLogout(); navigate('/'); }}
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all"
                title="Logout"
              >
                <i className="fa-solid fa-right-from-bracket"></i>
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center">
             <Link to="/dashboard" className="p-2 text-slate-500">
               <i className="fa-solid fa-house"></i>
             </Link>
             <button onClick={() => { onLogout(); navigate('/'); }} className="p-2 text-red-400 ml-2">
               <i className="fa-solid fa-power-off"></i>
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
