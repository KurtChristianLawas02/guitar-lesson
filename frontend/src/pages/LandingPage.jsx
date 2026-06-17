import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-guitar-900 to-dark-900">
      {/* Navigation */}
      <nav className="bg-dark-900 border-b border-dark-700 p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-guitar-400">🎸 Guitar Lesson</div>
          <div className="space-x-4">
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 text-white hover:text-guitar-400 transition"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/register')}
              className="px-4 py-2 bg-guitar-600 hover:bg-guitar-700 text-white rounded-lg transition"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Master Guitar Playing<br />
            <span className="text-guitar-400">From Beginner to Advanced</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Learn guitar through interactive lessons, quizzes, and practice tools.
            Join thousands of students on their musical journey.
          </p>
          <div className="flex gap-4 justify-center mt-8">
            <button
              onClick={() => navigate('/register')}
              className="px-8 py-3 bg-guitar-600 hover:bg-guitar-700 text-white font-bold rounded-lg transition"
            >
              Start Learning
            </button>
            <button
              onClick={() => navigate('/login')}
              className="px-8 py-3 border-2 border-guitar-600 text-guitar-400 hover:bg-guitar-600 hover:text-white font-bold rounded-lg transition"
            >
              Login
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Why Choose Guitar Lesson?</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 hover:border-guitar-600 transition">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-white mb-2">Comprehensive Content</h3>
            <p className="text-gray-400">
              From beginner basics to advanced techniques. Learn at your own pace with structured modules.
            </p>
          </div>

          <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 hover:border-guitar-600 transition">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-white mb-2">Interactive Lessons</h3>
            <p className="text-gray-400">
              Video lessons, PDFs, quizzes, and practice tools to reinforce your learning.
            </p>
          </div>

          <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 hover:border-guitar-600 transition">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-white mb-2">Track Progress</h3>
            <p className="text-gray-400">
              Monitor your learning journey with detailed progress tracking and achievements.
            </p>
          </div>

          <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 hover:border-guitar-600 transition">
            <div className="text-4xl mb-4">🎸</div>
            <h3 className="text-xl font-bold text-white mb-2">Chord Library</h3>
            <p className="text-gray-400">
              Access a comprehensive chord database with diagrams, fingerings, and audio samples.
            </p>
          </div>

          <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 hover:border-guitar-600 transition">
            <div className="text-4xl mb-4">⏱️</div>
            <h3 className="text-xl font-bold text-white mb-2">Practice Tools</h3>
            <p className="text-gray-400">
              Metronome, tuner, chord trainer, and scale trainer to enhance your practice sessions.
            </p>
          </div>

          <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 hover:border-guitar-600 transition">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-bold text-white mb-2">Certifications</h3>
            <p className="text-gray-400">
              Earn certificates upon completing each learning module to showcase your progress.
            </p>
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Our Learning Modules</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              level: 'Beginner',
              icon: '🌱',
              duration: '4 weeks',
              topics: ['Guitar Basics', 'Chords', 'Strumming', 'Simple Songs']
            },
            {
              level: 'Intermediate',
              icon: '🎵',
              duration: '6 weeks',
              topics: ['Barre Chords', 'Fingerstyle', 'Scales', 'Rhythm']
            },
            {
              level: 'Advanced',
              icon: '🚀',
              duration: '8 weeks',
              topics: ['Soloing', 'Improvisation', 'Modes', 'Techniques']
            }
          ].map((module, idx) => (
            <div key={idx} className="bg-dark-800 rounded-lg p-8 border border-dark-700 text-center">
              <div className="text-5xl mb-4">{module.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-2">{module.level}</h3>
              <p className="text-guitar-400 mb-6">{module.duration}</p>
              <ul className="text-left space-y-2 text-gray-400 mb-6">
                {module.topics.map((topic, i) => (
                  <li key={i}>✓ {topic}</li>
                ))}
              </ul>
              <button
                onClick={() => navigate('/register')}
                className="w-full px-4 py-2 bg-guitar-600 hover:bg-guitar-700 text-white rounded-lg transition"
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">What Our Students Say</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: 'Alex Turner',
              text: 'Guitar Lesson transformed my playing! I went from zero to hero in 3 months.',
              rating: 5
            },
            {
              name: 'Sarah Johnson',
              text: 'The practice tools are amazing. The metronome and chord trainer really helped me improve.',
              rating: 5
            },
            {
              name: 'Mike Chen',
              text: 'Best online guitar course I\'ve tried. Structured, comprehensive, and fun!',
              rating: 5
            }
          ].map((testimonial, idx) => (
            <div key={idx} className="bg-dark-800 rounded-lg p-6 border border-dark-700">
              <div className="text-yellow-400 mb-3">{'⭐'.repeat(testimonial.rating)}</div>
              <p className="text-gray-300 mb-4">"{testimonial.text}"</p>
              <p className="text-guitar-400 font-medium">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="bg-gradient-to-r from-guitar-600 to-guitar-700 rounded-lg p-12">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your Guitar Journey?</h2>
          <p className="text-gray-100 mb-8 text-lg">
            Join thousands of students learning guitar online today.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="px-8 py-4 bg-white text-guitar-600 font-bold rounded-lg hover:bg-gray-100 transition text-lg"
          >
            Sign Up For Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-900 border-t border-dark-700 py-8 mt-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-500">
          <p>&copy; 2024 Guitar Lesson. All rights reserved.</p>
          <p className="mt-2">Made with ❤️ for guitar enthusiasts</p>
        </div>
      </footer>
    </div>
  );
}
