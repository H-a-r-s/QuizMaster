import { useNavigate } from 'react-router';
import { PlayCircle, Activity, TrendingUp, Clock, Award, BookOpen, Target } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import { Navbar } from '../components/Navbar';
import { useEffect } from 'react';

export default function UserDashboard() {
  const navigate = useNavigate();
  const { currentUser, currentUserProfile, quizzes, attempts } = useQuiz();

  useEffect(() => {
    if (!currentUserProfile || currentUserProfile.role !== 'user') {
      navigate('/dashboard');
    }
  }, [currentUserProfile, navigate]);

  if (!currentUserProfile || currentUserProfile.role !== 'user') {
    return null;
  }

  const userAttempts = attempts[currentUser] || {};
  const attemptedQuizzes = Object.values(userAttempts);
  
  const totalAttempts = attemptedQuizzes.length;
  const passedQuizzes = attemptedQuizzes.filter(a => a.passed).length;
  const averageScore = totalAttempts > 0
    ? Math.round(attemptedQuizzes.reduce((sum, a) => sum + (a.percentage || 0), 0) / totalAttempts)
    : 0;

  const recentAttempts = attemptedQuizzes
    .sort((a, b) => (b.endTime || 0) - (a.endTime || 0))
    .slice(0, 5);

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

  const getQuizDetails = (quizId: string) => {
    return quizzes.find(q => q.id === quizId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 via-blue-500 to-indigo-600">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl text-white mb-2">Student Dashboard</h1>
          <p className="text-white/80">Welcome back, {currentUserProfile.email.split('@')[0]}!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                <PlayCircle className="w-6 h-6 text-teal-600" />
              </div>
            </div>
            <p className="text-3xl text-gray-800 mb-1">{totalAttempts}</p>
            <p className="text-sm text-gray-600">Quizzes Attempted</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-3xl text-gray-800 mb-1">{passedQuizzes}</p>
            <p className="text-sm text-gray-600">Quizzes Passed</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-3xl text-gray-800 mb-1">{averageScore}%</p>
            <p className="text-sm text-gray-600">Average Score</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-3xl text-gray-800 mb-1">
              {totalAttempts > 0 ? Math.round((passedQuizzes / totalAttempts) * 100) : 0}%
            </p>
            <p className="text-sm text-gray-600">Success Rate</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Quiz Attempts */}
          <div className="bg-white rounded-3xl shadow-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl text-gray-800 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-teal-600" />
                Recent Quiz Attempts
              </h2>
              <button
                onClick={() => navigate('/take-quiz')}
                className="p-2 hover:bg-teal-50 rounded-lg transition-colors"
              >
                <PlayCircle className="w-5 h-5 text-teal-600" />
              </button>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recentAttempts.length > 0 ? (
                recentAttempts.map((attempt) => {
                  const quiz = getQuizDetails(attempt.quizId);
                  if (!quiz) return null;
                  
                  return (
                    <div
                      key={attempt.quizId}
                      className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors cursor-pointer"
                      onClick={() => navigate(`/quiz-result/${attempt.quizId}`)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="text-lg text-gray-800 mb-1">{quiz.title}</h3>
                          <p className="text-sm text-gray-600">{quiz.subject}</p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm ${
                          attempt.passed
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {attempt.percentage}%
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>Score: {attempt.score}/{quiz.questions.reduce((sum, q) => sum + q.marks, 0)}</span>
                        <span>{formatDate(attempt.endTime || 0)}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No quiz attempts yet</p>
                  <button
                    onClick={() => navigate('/take-quiz')}
                    className="mt-4 px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                  >
                    Take Your First Quiz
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

          {/* Progress Chart */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 lg:col-span-2">
            <h2 className="text-2xl text-gray-800 mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-600" />
              Performance Overview
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#14b8a6"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - averageScore / 100)}`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl text-gray-800">{averageScore}%</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">Average Score</p>
              </div>

              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#10b981"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - (totalAttempts > 0 ? passedQuizzes / totalAttempts : 0))}`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl text-gray-800">{totalAttempts > 0 ? Math.round((passedQuizzes / totalAttempts) * 100) : 0}%</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">Pass Rate</p>
              </div>

              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#e5e7eb"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="#3b82f6"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - Math.min(totalAttempts / 10, 1))}`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl text-gray-800">{totalAttempts}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">Total Attempts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Action */}
        <div className="mt-8 bg-gradient-to-r from-teal-600 to-blue-600 rounded-3xl shadow-2xl p-8 text-center">
          <h2 className="text-3xl text-white mb-4">Ready for a New Challenge?</h2>
          <p className="text-white/90 mb-6">Test your knowledge and improve your skills</p>
          <button
            onClick={() => navigate('/take-quiz')}
            className="bg-white text-teal-600 px-8 py-3 rounded-xl hover:shadow-lg transition-all transform hover:scale-105 inline-flex items-center gap-2"
          >
            <PlayCircle className="w-5 h-5" />
            Browse Quizzes
          </button>
        </div>
      </div>
    </div>
  );
}