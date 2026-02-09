import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Clock, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';

export default function QuizAttempt() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { getQuiz, saveAttempt } = useQuiz();
  const quiz = getQuiz(quizId!);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [questionId: string]: number }>({});
  const [timeLeft, setTimeLeft] = useState(quiz ? quiz.duration * 60 : 0);
  const [showWarning, setShowWarning] = useState(false);

  // Handle redirect if quiz doesn't exist
  useEffect(() => {
    if (!quiz) {
      navigate('/take-quiz');
    }
  }, [quiz, navigate]);

  const submitQuiz = () => {
    if (!quiz) return;

    const totalMarks = quiz.questions.reduce((sum, q) => sum + q.marks, 0);
    const score = quiz.questions.reduce((total, question) => {
      if (answers[question.id] === question.correctAnswer) {
        return total + question.marks;
      }
      return total;
    }, 0);
    const percentage = Math.round((score / totalMarks) * 100);
    const passed = percentage >= 60;

    const attempt = {
      quizId: quiz.id,
      answers,
      startTime: Date.now(),
      endTime: Date.now(),
      score,
      percentage,
      passed,
    };

    saveAttempt(attempt);
    navigate(`/quiz-result/${quiz.id}`);
  };

  // Handle timer
  useEffect(() => {
    if (!quiz) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitQuiz();
          return 0;
        }
        if (prev <= 60 && !showWarning) {
          setShowWarning(true);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz, showWarning]);

  if (!quiz) {
    return null;
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];

  const handleAnswerSelect = (optionIndex: number) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: optionIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    submitQuiz();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600">
      {/* Top Bar */}
      <div className="bg-white/95 backdrop-blur-sm shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-lg text-gray-800">{quiz.title}</h1>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
              timeLeft <= 60 ? 'bg-red-100' : 'bg-orange-100'
            }`}>
              <Clock className={`w-5 h-5 ${timeLeft <= 60 ? 'text-red-600' : 'text-orange-600'}`} />
              <span className={`text-lg ${timeLeft <= 60 ? 'text-red-600 animate-pulse' : 'text-orange-600'}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Warning Banner */}
      {showWarning && timeLeft > 0 && (
        <div className="bg-red-500 text-white px-4 py-3 text-center flex items-center justify-center gap-2">
          <AlertCircle className="w-5 h-5" />
          <span>Less than 1 minute remaining! Quiz will auto-submit when time expires.</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Question Navigation Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-sm text-gray-700 mb-4">Questions</h3>
              <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
                {quiz.questions.map((question, index) => (
                  <button
                    key={question.id}
                    onClick={() => setCurrentQuestionIndex(index)}
                    className={`w-10 h-10 rounded-lg text-sm transition-all ${
                      index === currentQuestionIndex
                        ? 'bg-purple-600 text-white shadow-md'
                        : answers[question.id] !== undefined
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 text-sm text-gray-600">
                <p>Answered: {answeredCount}/{quiz.questions.length}</p>
              </div>
            </div>
          </div>

          {/* Question Card */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-gray-500">
                  Question {currentQuestionIndex + 1} of {quiz.questions.length}
                </span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full">
                  {currentQuestion.marks} marks
                </span>
              </div>

              <h2 className="text-2xl text-gray-800 mb-8">
                {currentQuestion.questionText}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      answers[currentQuestion.id] === index
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        answers[currentQuestion.id] === index
                          ? 'border-purple-600 bg-purple-600'
                          : 'border-gray-300'
                      }`}>
                        {answers[currentQuestion.id] === index && (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className={answers[currentQuestion.id] === index ? 'text-purple-700' : 'text-gray-700'}>
                        {option}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-xl hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
                Previous
              </button>

              <div className="flex gap-4">
                {currentQuestionIndex === quiz.questions.length - 1 ? (
                  <button
                    onClick={handleSubmit}
                    className="px-8 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all"
                  >
                    Submit Quiz
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all"
                  >
                    Next
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}