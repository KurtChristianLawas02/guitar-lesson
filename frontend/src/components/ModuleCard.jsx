import React from 'react';

export default function ModuleCard({ title, progress, completed, total }) {
  return (
    <div className="bg-dark-700 rounded-lg p-6 space-y-4">
      <h3 className="text-lg font-bold text-white">{title}</h3>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Progress</span>
          <span className="text-white font-medium">{progress}%</span>
        </div>
        <div className="w-full bg-dark-600 rounded-full h-2">
          <div
            className="bg-guitar-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <p className="text-sm text-gray-400">
        {completed} of {total} lessons completed
      </p>

      <button className="w-full px-4 py-2 bg-guitar-600 hover:bg-guitar-700 text-white rounded-lg text-sm transition">
        Continue Learning
      </button>
    </div>
  );
}
