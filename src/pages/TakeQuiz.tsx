import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Search, Clock, BookOpen, PlayCircle } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

export default function TakeQuiz() {
  const navigate = useNavigate();
  const { quizzes } = useQuiz();
  const [searchId, setSearchId] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);

  const allKeywords = Array.from(
    new Set(quizzes.flatMap((q) => q.keywords))
  );

  const toggleKeyword = (keyword: string) => {
    if (selectedKeywords.includes(keyword)) {
      setSelectedKeywords(selectedKeywords.filter((k) => k !== keyword));
    } else {
      setSelectedKeywords([...selectedKeywords, keyword]);
    }
  };

  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchesId = !searchId || quiz.id.toLowerCase().includes(searchId.toLowerCase());
    const matchesKeywords =
      selectedKeywords.length === 0 ||
      selectedKeywords.some((k) => quiz.keywords.includes(k));
    return matchesId && matchesKeywords;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 via-blue-500 to-indigo-600">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-xl text-gray-800">Take a Quiz</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-8">
          {/* Search by ID */}
          <div className="mb-6">
            <label className="block text-sm text-gray-700 mb-3">Search by Quiz ID</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
                placeholder="Enter Quiz ID (e.g., QUIZ001)"
              />
            </div>
          </div>

          <div className="text-center text-gray-500 my-4">OR</div>

          {/* Filter by Keywords */}
          <div>
            <label className="block text-sm text-gray-700 mb-3">Filter by Keywords</label>
            <div className="flex flex-wrap gap-2">
              {allKeywords.map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => toggleKeyword(keyword)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-200 ${
                    selectedKeywords.includes(keyword)
                      ? 'bg-teal-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quiz List */}
        <div className="space-y-4">
          <h2 className="text-2xl text-white mb-4">
            Available Quizzes ({filteredQuizzes.length})
          </h2>
          {filteredQuizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl text-gray-800 mb-1">{quiz.title}</h3>
                      <p className="text-sm text-gray-600">Quiz ID: {quiz.id}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {quiz.subject}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {quiz.duration} minutes
                    </div>
                    <div className="flex items-center gap-1">
                      {quiz.questions.length} questions
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {quiz.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="px-3 py-1 bg-teal-50 text-teal-700 text-xs rounded-full"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/quiz-attempt/${quiz.id}`)}
                  className="bg-gradient-to-r from-teal-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center gap-2 justify-center"
                >
                  <PlayCircle className="w-5 h-5" />
                  Start Quiz
                </button>
              </div>
            </div>
          ))}
          {filteredQuizzes.length === 0 && (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <p className="text-gray-500 text-lg">No quizzes found matching your criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
