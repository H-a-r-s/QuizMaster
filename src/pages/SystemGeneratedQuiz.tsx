import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Eye } from 'lucide-react';
import { useQuiz } from '../context/QuizContext';
import { PublishModal } from '../components/PublishModal';

export default function SystemGeneratedQuiz() {
  const navigate = useNavigate();
  const { addQuiz, currentUser } = useQuiz();
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [quizTitle, setQuizTitle] = useState('');
  const [subject, setSubject] = useState('Programming');
  const [numQuestions, setNumQuestions] = useState(5);
  const [generatedQuestions, setGeneratedQuestions] = useState<any[]>([]);
  const [hasGenerated, setHasGenerated] = useState(false);

  const subjects = [
    'Programming',
    'Web Development',
    'Data Science',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'History',
    'Geography',
    'English Literature',
  ];

  const generateQuestions = () => {
    // Mock question generation
    const questions = Array.from({ length: numQuestions }, (_, i) => ({
      id: `q${i + 1}`,
      questionText: `${subject} Question ${i + 1}: This is a sample auto-generated question about ${subject.toLowerCase()}?`,
      options: [
        `Option A for question ${i + 1}`,
        `Option B for question ${i + 1}`,
        `Option C for question ${i + 1}`,
        `Option D for question ${i + 1}`,
      ],
      correctAnswer: Math.floor(Math.random() * 4),
      marks: 5,
    }));
    setGeneratedQuestions(questions);
    setHasGenerated(true);
  };

  const handlePublish = (quizId: string, keywords: string[], selectedSubject: string, duration: number) => {
    const quiz = {
      id: quizId,
      title: quizTitle,
      subject: selectedSubject,
      duration,
      keywords,
      createdBy: currentUser,
      createdAt: Date.now(),
      questions: generatedQuestions,
    };
    addQuiz(quiz);
    setShowPublishModal(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 via-blue-500 to-indigo-600">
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
            <h1 className="text-xl text-gray-800">System-Generated Quiz</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Quiz Title */}
          <div className="mb-6">
            <label className="block text-sm text-gray-700 mb-2">Quiz Title</label>
            <input
              type="text"
              value={quizTitle}
              onChange={(e) => setQuizTitle(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
              placeholder="Enter quiz title..."
              required
            />
          </div>

          {/* Subject Selection */}
          <div className="mb-6">
            <label className="block text-sm text-gray-700 mb-2">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:outline-none transition-colors"
            >
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Number of Questions */}
          <div className="mb-8">
            <label className="block text-sm text-gray-700 mb-2">Number of Questions</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="3"
                max="20"
                value={numQuestions}
                onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-2xl text-teal-600 min-w-[3rem] text-center">{numQuestions}</span>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={generateQuestions}
            disabled={!quizTitle}
            className="w-full bg-gradient-to-r from-teal-600 to-blue-600 text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 mb-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Generate Questions
          </button>

          {/* Preview Questions */}
          {hasGenerated && (
            <div className="space-y-4 mb-6">
              <h3 className="text-lg text-gray-800 flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Preview Generated Questions
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {generatedQuestions.map((q, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-800 mb-2">
                      <span className="text-teal-600">Q{i + 1}:</span> {q.questionText}
                    </p>
                    <div className="space-y-1">
                      {q.options.map((opt: string, j: number) => (
                        <p key={j} className="text-xs text-gray-600 flex items-center gap-2">
                          {j === q.correctAnswer && (
                            <span className="text-green-600">✓</span>
                          )}
                          {opt}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Publish Button */}
          {hasGenerated && (
            <button
              onClick={() => setShowPublishModal(true)}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-xl hover:shadow-lg transition-all duration-300"
            >
              Publish Quiz
            </button>
          )}
        </div>
      </div>

      {/* Publish Modal */}
      {showPublishModal && (
        <PublishModal
          onClose={() => setShowPublishModal(false)}
          onPublish={handlePublish}
          defaultSubject={subject}
        />
      )}
    </div>
  );
}