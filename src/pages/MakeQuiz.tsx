import { useNavigate } from 'react-router';
import { ArrowLeft, PenTool, Sparkles } from 'lucide-react';

export default function MakeQuiz() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-indigo-600">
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
            <h1 className="text-xl text-gray-800">Choose Quiz Type</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-white mb-4">How would you like to create your quiz?</h2>
          <p className="text-xl text-white/90">Choose the method that works best for you</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* User-Created Quiz */}
          <div className="bg-white rounded-3xl shadow-2xl p-10 transform transition-all duration-300 hover:scale-105 cursor-pointer"
            onClick={() => navigate('/make-quiz/user-created')}
          >
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <PenTool className="w-12 h-12 text-white" />
              </div>
              <div>
                <h3 className="text-2xl text-gray-800 mb-3">User-Created Quiz</h3>
                <p className="text-gray-600 mb-6">
                  Manually create your quiz with custom questions, options, and correct answers
                </p>
                <div className="bg-purple-50 rounded-xl p-4 text-left">
                  <p className="text-sm text-gray-700">✓ Full control over questions</p>
                  <p className="text-sm text-gray-700">✓ Custom difficulty levels</p>
                  <p className="text-sm text-gray-700">✓ Personalized content</p>
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-300">
                Create Manually
              </button>
            </div>
          </div>

          {/* System-Generated Quiz */}
          <div className="bg-white rounded-3xl shadow-2xl p-10 transform transition-all duration-300 hover:scale-105 cursor-pointer"
            onClick={() => navigate('/make-quiz/system-generated')}
          >
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-24 h-24 bg-gradient-to-br from-teal-500 to-blue-500 rounded-2xl flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <div>
                <h3 className="text-2xl text-gray-800 mb-3">System-Generated Quiz</h3>
                <p className="text-gray-600 mb-6">
                  Let the system auto-generate questions based on subject and difficulty
                </p>
                <div className="bg-teal-50 rounded-xl p-4 text-left">
                  <p className="text-sm text-gray-700">✓ Quick and easy setup</p>
                  <p className="text-sm text-gray-700">✓ AI-powered questions</p>
                  <p className="text-sm text-gray-700">✓ Multiple subjects available</p>
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-teal-600 to-blue-600 text-white py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-300">
                Auto-Generate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
