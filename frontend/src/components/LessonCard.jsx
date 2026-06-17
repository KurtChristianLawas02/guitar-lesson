import React from 'react';
import { Link } from 'react-router-dom';

export default function LessonCard({ lesson, isCompleted }) {
  return (
    <Link to={`/lessons/${lesson.id}`}>
      <div className="bg-dark-800 rounded-lg overflow-hidden border border-dark-700 hover:border-guitar-600 transition h-full">
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-white flex-1">{lesson.title}</h3>
            {isCompleted && (
              <span className="px-2 py-1 bg-green-600 text-white text-xs rounded">✓</span>
            )}
          </div>
          
          <p className="text-gray-400 text-sm line-clamp-2">{lesson.description}</p>

          <div className="flex gap-2 flex-wrap">
            <span className={`px-3 py-1 rounded text-xs font-medium ${
              lesson.level === 'beginner' ? 'bg-green-600 text-white' :
              lesson.level === 'intermediate' ? 'bg-yellow-600 text-white' :
              'bg-red-600 text-white'
            }`}>
              {lesson.level}
            </span>
            
            {lesson.duration && (
              <span className="px-3 py-1 bg-dark-700 text-gray-400 rounded text-xs">
                ⏱️ {lesson.duration}min
              </span>
            )}
          </div>

          {lesson.video_url && (
            <span className="text-xs text-guitar-400">📹 Video included</span>
          )}
          {lesson.pdf_url && (
            <span className="text-xs text-guitar-400">📄 PDF included</span>
          )}
        </div>
      </div>
    </Link>
  );
}
