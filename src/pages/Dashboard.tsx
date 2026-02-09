import { useNavigate } from 'react-router';
import { PenLine, PlayCircle, GraduationCap, LogOut } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import { useEffect } from 'react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { currentUserProfile } = useQuiz();

  useEffect(() => {
    if (currentUserProfile) {
      if (currentUserProfile.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/user-dashboard');
      }
    }
  }, [currentUserProfile, navigate]);

  const handleLogout = () => {
    navigate('/');
  };

  // Fallback UI while redirecting
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 via-blue-500 to-indigo-600">
      {/* Top Navbar */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-purple-600" />
              <span className="text-xl text-gray-800">QuizMaster</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white">
                  {currentUserProfile?.email.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-gray-700 hidden sm:block">{currentUserProfile?.email}</span>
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

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl text-white mb-4">
            Welcome to QuizMaster
          </h1>
          <p className="text-xl text-white/90">
            What would you like to do today?
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Make a Quiz Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 transform transition-all duration-300 hover:scale-105 hover:shadow-3xl">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <PenLine className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-gray-800 mb-3">Make a Quiz</h2>
                <p className="text-gray-600">
                  Create your own or auto-generate quizzes
                </p>
              </div>
              <button
                onClick={() => navigate('/make-quiz')}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                Create Quiz
              </button>
            </div>
          </div>

          {/* Take a Quiz Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 transform transition-all duration-300 hover:scale-105 hover:shadow-3xl">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-blue-500 rounded-2xl flex items-center justify-center">
                <PlayCircle className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-2xl text-gray-800 mb-3">Take a Quiz</h2>
                <p className="text-gray-600">
                  Search and attempt published quizzes
                </p>
              </div>
              <button
                onClick={() => navigate('/take-quiz')}
                className="w-full bg-gradient-to-r from-teal-600 to-blue-600 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-300"
              >
                Start Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}