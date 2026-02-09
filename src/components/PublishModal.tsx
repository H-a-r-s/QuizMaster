import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';

interface PublishModalProps {
  onClose: () => void;
  onPublish: (quizId: string, keywords: string[], subject: string, duration: number) => void;
  defaultSubject?: string;
}

export function PublishModal({ onClose, onPublish, defaultSubject = '' }: PublishModalProps) {
  const [quizId, setQuizId] = useState(`QUIZ${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`);
  const [subject, setSubject] = useState(defaultSubject);
  const [duration, setDuration] = useState(15);
  const [showSuccess, setShowSuccess] = useState(false);

  const availableKeywords = [
    'programming',
    'javascript',
    'react',
    'web-dev',
    'frontend',
    'backend',
    'database',
    'algorithm',
    'data-structure',
    'testing',
    'beginner',
    'intermediate',
    'advanced',
  ];

  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);

  const toggleKeyword = (keyword: string) => {
    if (selectedKeywords.includes(keyword)) {
      setSelectedKeywords(selectedKeywords.filter((k) => k !== keyword));
    } else {
      setSelectedKeywords([...selectedKeywords, keyword]);
    }
  };

  const handlePublish = () => {
    setShowSuccess(true);
    setTimeout(() => {
      onPublish(quizId, selectedKeywords, subject, duration);
    }, 1500);
  };

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) {
      setDuration(value);
    }
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl text-gray-800 mb-3">Success!</h2>
          <p className="text-gray-600 mb-2">Your quiz has been published</p>
          <p className="text-2xl text-purple-600">Quiz ID: {quizId}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl text-gray-800">Publish Quiz</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Quiz ID */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">Unique Quiz ID</label>
            <input
              type="text"
              value={quizId}
              onChange={(e) => setQuizId(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="Enter unique quiz ID..."
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
              placeholder="Enter subject..."
            />
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">Duration (minutes)</label>
            <input
              type="number"
              value={duration}
              onChange={handleDurationChange}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors"
              min="5"
              max="180"
            />
          </div>

          {/* Keywords */}
          <div>
            <label className="block text-sm text-gray-700 mb-3">Keywords (Select tags)</label>
            <div className="flex flex-wrap gap-2">
              {availableKeywords.map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => toggleKeyword(keyword)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-200 ${
                    selectedKeywords.includes(keyword)
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>

          {/* Publish Button */}
          <button
            onClick={handlePublish}
            disabled={!quizId || !subject || selectedKeywords.length === 0}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirm & Publish
          </button>
        </div>
      </div>
    </div>
  );
}