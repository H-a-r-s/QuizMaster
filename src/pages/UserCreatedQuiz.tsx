import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Plus, Trash2, CheckCircle } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import { PublishModal } from '../components/PublishModal';

interface Question {
  questionText: string;
  options: string[];
  correctAnswer: number;
  marks: number;
}

export default function UserCreatedQuiz() {
  const navigate = useNavigate();
  const { addQuiz, currentUser } = useQuiz();
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [quizTitle, setQuizTitle] = useState('');
  const [questions, setQuestions] = useState<Question[]>([
    {
      questionText: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      marks: 5,
    },
  ]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        questionText: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        marks: 5,
      },
    ]);
  };

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      setQuestions(questions.filter((_, i) => i !== index));
    }
  };

  const updateQuestion = (index: number, field: string, value: any) => {
    const updated = [...questions];
    (updated[index] as any)[field] = value;
    setQuestions(updated);
  };

  const updateOption = (qIndex: number, oIndex: number, value: string) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const handlePublish = (quizId: string, keywords: string[], subject: string, duration: number) => {
    const quiz = {
      id: quizId,
      title: quizTitle,
      subject,
      duration,
      keywords,
      createdBy: currentUser,
      createdAt: Date.now(),
      questions: questions.map((q, i) => ({
        id: `q${i + 1}`,
        questionText: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        marks: q.marks,
      })),
    };
    addQuiz(quiz);
    setShowPublishModal(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">
            <button
              onClick={() => navigate('/make-quiz')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-xl text-gray-800">Create User-Defined Quiz</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Quiz Title */}
          <div className="mb-8">
            <label className="block text-sm text-gray-700 mb-2">Quiz Title</label>
            <input
              type="text"
              value={quizTitle}
              onChange={(e) => setQuizTitle(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="Enter quiz title..."
              required
            />
          </div>

          {/* Questions */}
          <div className="space-y-6">
            {questions.map((question, qIndex) => (
              <div key={qIndex} className="bg-gray-50 rounded-2xl p-6 relative">
                {questions.length > 1 && (
                  <button
                    onClick={() => removeQuestion(qIndex)}
                    className="absolute top-4 right-4 p-2 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </button>
                )}

                <h3 className="text-lg text-gray-800 mb-4">Question {qIndex + 1}</h3>

                {/* Question Text */}
                <div className="mb-4">
                  <label className="block text-sm text-gray-700 mb-2">Question Text</label>
                  <textarea
                    value={question.questionText}
                    onChange={(e) => updateQuestion(qIndex, 'questionText', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
                    rows={3}
                    placeholder="Enter your question..."
                    required
                  />
                </div>

                {/* Options */}
                <div className="space-y-3 mb-4">
                  <label className="block text-sm text-gray-700">Options</label>
                  {question.options.map((option, oIndex) => (
                    <div key={oIndex} className="flex items-center gap-3">
                      <input
                        type="radio"
                        name={`correct-${qIndex}`}
                        checked={question.correctAnswer === oIndex}
                        onChange={() => updateQuestion(qIndex, 'correctAnswer', oIndex)}
                        className="w-5 h-5 text-purple-600"
                      />
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                        className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                        placeholder={`Option ${oIndex + 1}`}
                        required
                      />
                      {question.correctAnswer === oIndex && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Marks */}
                <div className="flex items-center gap-4">
                  <label className="text-sm text-gray-700">Marks:</label>
                  <input
                    type="number"
                    value={question.marks}
                    onChange={(e) => updateQuestion(qIndex, 'marks', parseInt(e.target.value))}
                    className="w-20 px-3 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                    min="1"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Add Question Button */}
          <button
            onClick={addQuestion}
            className="mt-6 w-full py-3 border-2 border-dashed border-purple-300 rounded-xl text-purple-600 hover:bg-purple-50 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Another Question
          </button>

          {/* Publish Button */}
          <button
            onClick={() => setShowPublishModal(true)}
            disabled={!quizTitle || questions.some(q => !q.questionText || q.options.some(o => !o))}
            className="mt-8 w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-xl hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Publish Quiz
          </button>
        </div>
      </div>

      {/* Publish Modal */}
      {showPublishModal && (
        <PublishModal
          onClose={() => setShowPublishModal(false)}
          onPublish={handlePublish}
        />
      )}
    </div>
  );
}