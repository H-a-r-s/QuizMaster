import { useNavigate } from 'react-router';
import { GraduationCap, LogOut, Home } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

export function Navbar() {
  const navigate = useNavigate();
  const { currentUserProfile, logout } = useQuiz();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-purple-600" />
            <span className="text-xl text-gray-800">QuizMaster</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Dashboard"
            >
              <Home className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white">
                {currentUserProfile?.email.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm text-gray-700">{currentUserProfile?.email.split('@')[0]}</p>
                <p className="text-xs text-gray-500 capitalize">{currentUserProfile?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
