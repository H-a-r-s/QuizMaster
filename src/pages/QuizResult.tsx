import { useNavigate, useParams } from 'react-router';
import { Award, CheckCircle, XCircle, Home, Eye } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import { useState, useEffect } from 'react';

export default function QuizResult() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { getQuiz, attempts, currentUser } = useQuiz();
  const quiz = getQuiz(quizId!);
  const attempt = attempts[currentUser]?.[quizId!];
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    if (!quiz || !attempt) {
      navigate('/take-quiz');
    }
  }, [quiz, attempt, navigate]);

  if (!quiz || !attempt) {
    return null;
  }

  const totalMarks = quiz.questions.reduce((sum, q) => sum + q.marks, 0);
  const score = attempt.score || 0;
  const percentage = Math.round((score / totalMarks) * 100);
  const passed = percentage >= 60;

  const correctAnswers = quiz.questions.filter(
    (q) => attempt.answers[q.id] === q.correctAnswer
  ).length;
  const wrongAnswers = quiz.questions.length - correctAnswers;

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 via-blue-500 to-indigo-600">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {!showReview ? (
          <>
            {/* Result Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-6">
              {/* Pass/Fail Badge */}
              <div className="text-center mb-8">
                <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-lg mb-6 ${
                  passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}>
                  {passed ? (
                    <>
                      <Award className="w-6 h-6" />
                      Passed!
                    </>
                  ) : (
                    <>
                      <XCircle className="w-6 h-6" />
                      Keep Practicing
                    </>
                  )}
                </div>
                <h1 className="text-3xl md:text-4xl text-gray-800 mb-2">{quiz.title}</h1>
                <p className="text-gray-600">Quiz Results</p>
              </div>

              {/* Score Circle */}
              <div className="flex justify-center mb-8">
                <div className="relative w-48 h-48">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="#e5e7eb"
                      strokeWidth="16"
                      fill="none"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke={passed ? '#10b981' : '#ef4444'}
                      strokeWidth="16"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 88}`}
                      strokeDashoffset={`${2 * Math.PI * 88 * (1 - percentage / 100)}`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl text-gray-800">{percentage}%</span>
                    <span className="text-sm text-gray-600">{score}/{totalMarks} marks</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-green-50 rounded-2xl p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <span className="text-3xl text-green-600">{correctAnswers}</span>
                  </div>
                  <p className="text-sm text-gray-700">Correct Answers</p>
                </div>
                <div className="bg-red-50 rounded-2xl p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <XCircle className="w-6 h-6 text-red-600" />
                    <span className="text-3xl text-red-600">{wrongAnswers}</span>
                  </div>
                  <p className="text-sm text-gray-700">Wrong Answers</p>
                </div>
              </div>

              {/* Percentage Bar */}
              <div className="mb-8">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Your Score</span>
                  <span>{percentage}%</span>
                </div>
                <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 ${
                      passed ? 'bg-gradient-to-r from-green-500 to-teal-500' : 'bg-gradient-to-r from-red-500 to-orange-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setShowReview(true)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  <Eye className="w-5 h-5" />
                  Review Answers
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all"
                >
                  <Home className="w-5 h-5" />
                  Go to Dashboard
                </button>
              </div>
            </div>

            {/* Celebration Message */}
            {passed && (
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 text-center">
                <p className="text-lg text-gray-700">
                  🎉 Congratulations! You've successfully passed this quiz!
                </p>
              </div>
            )}
          </>
        ) : (
          /* Review Answers */
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl text-white">Review Answers</h2>
              <button
                onClick={() => setShowReview(false)}
                className="px-6 py-2 bg-white text-gray-700 rounded-xl hover:shadow-md transition-all"
              >
                Back to Results
              </button>
            </div>

            {quiz.questions.map((question, index) => {
              const userAnswer = attempt.answers[question.id];
              const isCorrect = userAnswer === question.correctAnswer;

              return (
                <div key={question.id} className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isCorrect ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg text-gray-800 mb-3">
                        Question {index + 1}: {question.questionText}
                      </h3>
                      <div className="space-y-2">
                        {question.options.map((option, optIndex) => (
                          <div
                            key={optIndex}
                            className={`p-3 rounded-lg ${
                              optIndex === question.correctAnswer
                                ? 'bg-green-100 border-2 border-green-500'
                                : optIndex === userAnswer && !isCorrect
                                ? 'bg-red-100 border-2 border-red-500'
                                : 'bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              {optIndex === question.correctAnswer && (
                                <CheckCircle className="w-5 h-5 text-green-600" />
                              )}
                              {optIndex === userAnswer && !isCorrect && (
                                <XCircle className="w-5 h-5 text-red-600" />
                              )}
                              <span className={
                                optIndex === question.correctAnswer
                                  ? 'text-green-700'
                                  : optIndex === userAnswer && !isCorrect
                                  ? 'text-red-700'
                                  : 'text-gray-700'
                              }>
                                {option}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                      {!isCorrect && (
                        <p className="mt-3 text-sm text-gray-600">
                          Correct answer: {question.options[question.correctAnswer]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            <button
              onClick={() => navigate('/dashboard')}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all"
            >
              <Home className="w-5 h-5" />
              Go to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}