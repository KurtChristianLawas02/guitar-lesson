import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { lessonService, quizService, progressService } from '../services/api';

export default function LessonDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [answers, setAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLesson();
  }, [id]);

  const loadLesson = async () => {
    try {
      setLoading(true);
      const [lessonRes, quizRes] = await Promise.all([
        lessonService.getLesson(id),
        quizService.getQuizzes(id)
      ]);
      setLesson(lessonRes.data.data);
      setQuizzes(quizRes.data.data || []);
    } catch (error) {
      console.error('Error loading lesson:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({
      ...answers,
      [questionId]: answer
    });
  };

  const handleSubmitQuiz = async () => {
    try {
      const response = await quizService.submitQuiz(id, answers);
      setQuizResult(response.data.data);
      
      // Mark lesson as completed
      await progressService.completeLesson(id);
    } catch (error) {
      console.error('Error submitting quiz:', error);
    }
  };

  if (loading) return <div className="text-center text-gray-400">Loading...</div>;
  if (!lesson) return <div className="text-center text-gray-400">Lesson not found</div>;

  return (
    <div className="space-y-6">
      {/* Lesson Header */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{lesson.title}</h1>
            <p className="text-guitar-400 mb-4">{lesson.description}</p>
            <div className="flex gap-4">
              <span className="px-3 py-1 bg-guitar-600 text-white rounded text-sm font-medium">
                {lesson.level.charAt(0).toUpperCase() + lesson.level.slice(1)}
              </span>
              {lesson.duration && (
                <span className="px-3 py-1 bg-dark-700 text-gray-400 rounded text-sm">
                  {lesson.duration} minutes
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Video */}
      {lesson.video_url && (
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h2 className="text-xl font-bold text-white mb-4">Video Lesson</h2>
          <video
            controls
            className="w-full rounded-lg bg-black"
            src={lesson.video_url}
          />
        </div>
      )}

      {/* Content */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <h2 className="text-xl font-bold text-white mb-4">Lesson Content</h2>
        <div className="text-gray-300 prose prose-invert max-w-none">
          {lesson.content}
        </div>
      </div>

      {/* PDF */}
      {lesson.pdf_url && (
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <a
            href={lesson.pdf_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 bg-guitar-600 hover:bg-guitar-700 text-white rounded-lg"
          >
            Download PDF Notes
          </a>
        </div>
      )}

      {/* Quiz */}
      {quizzes.length > 0 && (
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h2 className="text-xl font-bold text-white mb-4">Quiz</h2>
          
          {quizResult ? (
            <div className="space-y-4">
              <div className="text-center p-6 bg-dark-700 rounded-lg">
                <div className="text-4xl font-bold text-guitar-400 mb-2">
                  {quizResult.score}%
                </div>
                <p className="text-white">
                  You got {quizResult.correctCount} out of {quizResult.totalQuestions} questions correct
                </p>
              </div>

              {quizResult.results.map((result, index) => (
                <div key={index} className="p-4 bg-dark-700 rounded-lg">
                  <p className="text-white font-medium mb-2">{result.question}</p>
                  <p className={`text-sm ${result.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                    Your answer: {result.userAnswer}
                  </p>
                  {!result.isCorrect && (
                    <p className="text-sm text-green-400">Correct: {result.correctAnswer}</p>
                  )}
                  {result.explanation && (
                    <p className="text-sm text-gray-400 mt-2">{result.explanation}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {quizzes.map((quiz) => (
                <div key={quiz.id} className="p-4 bg-dark-700 rounded-lg">
                  <p className="text-white font-medium mb-3">{quiz.question}</p>
                  <div className="space-y-2">
                    {['option_a', 'option_b', 'option_c', 'option_d'].map(
                      option => quiz[option] && (
                        <label key={option} className="flex items-center text-gray-300 cursor-pointer hover:text-white">
                          <input
                            type="radio"
                            name={`quiz-${quiz.id}`}
                            value={option.charAt(7)}
                            onChange={(e) => handleAnswerChange(quiz.id, e.target.value)}
                            className="mr-2"
                            checked={answers[quiz.id] === option.charAt(7)}
                          />
                          {quiz[option]}
                        </label>
                      )
                    )}
                  </div>
                </div>
              ))}

              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(answers).length !== quizzes.length}
                className="w-full px-4 py-2 bg-guitar-600 hover:bg-guitar-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Quiz
              </button>
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => navigate('/lessons')}
        className="px-4 py-2 bg-dark-700 hover:bg-dark-600 text-white rounded-lg"
      >
        Back to Lessons
      </button>
    </div>
  );
}
