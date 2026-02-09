import { useNavigate } from 'react-router';
import { PenLine, Activity, BarChart3, Calendar, Users, Clock, TrendingUp, BookOpen } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import { Navbar } from '../components/Navbar';
import { useEffect } from 'react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { currentUserProfile, quizzes, users } = useQuiz();

  useEffect(() => {
    if (!currentUserProfile || currentUserProfile.role !== 'admin') {
      navigate('/dashboard');
    }
  }, [currentUserProfile, navigate]);

  if (!currentUserProfile || currentUserProfile.role !== 'admin') {
    return null;
  }

  const publishedQuizzes = quizzes.filter(q => 
    currentUserProfile.quizzesPublished.includes(q.id)
  );

  const totalStudents = Object.values(users).filter(u => u.role === 'user').length;
  const totalAttempts = Object.values(users).reduce((sum, user) => 
    sum + user.quizzesAttempted.length, 0
  );

  const recentLogins = currentUserProfile.loginHistory
    .filter(activity => activity.type === 'login')
    .slice(-5)
    .reverse();

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-600">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl text-white mb-2">Admin Dashboard</h1>
          <p className="text-white/80">Welcome back, {currentUserProfile.email.split('@')[0]}!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl text-gray-800 mb-1">{publishedQuizzes.length}</p>
            <p className="text-sm text-gray-600">Quizzes Published</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl text-gray-800 mb-1">{totalStudents}</p>
            <p className="text-sm text-gray-600">Total Students</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-teal-600" />
              </div>
            </div>
            <p className="text-3xl text-gray-800 mb-1">{totalAttempts}</p>
            <p className="text-sm text-gray-600">Quiz Attempts</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-3xl text-gray-800 mb-1">
              {publishedQuizzes.length > 0 ? Math.round(totalAttempts / publishedQuizzes.length) : 0}
            </p>
            <p className="text-sm text-gray-600">Avg Attempts/Quiz</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Published Quizzes */}
          <div className="bg-white rounded-3xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl text-gray-800 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-purple-600" />
                Published Quizzes
              </h2>
              <button
                onClick={() => navigate('/make-quiz')}
                className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
              >
                <PenLine className="w-5 h-5 text-purple-600" />
              </button>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {publishedQuizzes.length > 0 ? (
                publishedQuizzes.map((quiz) => (
                  <div
                    key={quiz.id}
                    className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg text-gray-800 mb-1">{quiz.title}</h3>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            {quiz.subject}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {quiz.duration} min
                          </span>
                          <span>{quiz.questions.length} questions</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Created: {formatDate(quiz.createdAt)}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                        {quiz.id}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No quizzes published yet</p>
                  <button
                    onClick={() => navigate('/make-quiz')}
                    className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Create Your First Quiz
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Login Activity */}
          <div className="bg-white rounded-3xl shadow-2xl p-6">
            <h2 className="text-2xl text-gray-800 mb-6 flex items-center gap-2">
              <Activity className="w-6 h-6 text-indigo-600" />
              Login Activity
            </h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recentLogins.length > 0 ? (
                recentLogins.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-gray-50 rounded-xl p-4"
                  >
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Activity className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800">Logged in</p>
                      <p className="text-xs text-gray-500">{formatDate(activity.timestamp)}</p>
                    </div>
                    <span className="text-sm text-gray-600">{formatTime(activity.timestamp)}</span>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-500 py-8">No activity yet</p>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 lg:col-span-2">
            <h2 className="text-2xl text-gray-800 mb-6">Quick Actions</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <button
                onClick={() => navigate('/make-quiz')}
                className="p-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl text-white hover:shadow-lg transition-all transform hover:scale-105"
              >
                <PenLine className="w-8 h-8 mb-3" />
                <h3 className="text-lg mb-1">Create Quiz</h3>
                <p className="text-sm text-white/80">Make a new quiz</p>
              </button>
              <button
                onClick={() => navigate('/take-quiz')}
                className="p-6 bg-gradient-to-br from-teal-500 to-blue-500 rounded-2xl text-white hover:shadow-lg transition-all transform hover:scale-105"
              >
                <BarChart3 className="w-8 h-8 mb-3" />
                <h3 className="text-lg mb-1">View All Quizzes</h3>
                <p className="text-sm text-white/80">Browse quiz library</p>
              </button>
              <button
                className="p-6 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl text-white hover:shadow-lg transition-all transform hover:scale-105"
              >
                <Users className="w-8 h-8 mb-3" />
                <h3 className="text-lg mb-1">Manage Users</h3>
                <p className="text-sm text-white/80">View student progress</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}