import React, { useState, useEffect } from 'react';
import { lessonService, progressService } from '../services/api';
import LessonCard from '../components/LessonCard';
import { useProgressStore } from '../context/store';

export default function LessonsPage() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    level: '',
    module: '',
    page: 1
  });
  const { progress } = useProgressStore();

  useEffect(() => {
    loadLessons();
  }, [filters]);

  const loadLessons = async () => {
    try {
      setLoading(true);
      const response = await lessonService.getLessons({
        level: filters.level || undefined,
        module: filters.module || undefined,
        page: filters.page
      });
      setLessons(response.data.data.lessons || []);
    } catch (error) {
      console.error('Error loading lessons:', error);
    } finally {
      setLoading(false);
    }
  };

  const levelOptions = ['beginner', 'intermediate', 'advanced'];
  const moduleOptions = [
    { value: 1, label: 'Module 1 - Beginner' },
    { value: 2, label: 'Module 2 - Intermediate' },
    { value: 3, label: 'Module 3 - Advanced' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Lessons</h1>
      </div>

      {/* Filters */}
      <div className="bg-dark-800 rounded-lg p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-white mb-2">Level</label>
            <select
              value={filters.level}
              onChange={(e) => setFilters({ ...filters, level: e.target.value, page: 1 })}
              className="w-full px-4 py-2 bg-dark-700 text-white rounded-lg border border-dark-600"
            >
              <option value="">All Levels</option>
              {levelOptions.map(level => (
                <option key={level} value={level}>{level.charAt(0).toUpperCase() + level.slice(1)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-white mb-2">Module</label>
            <select
              value={filters.module}
              onChange={(e) => setFilters({ ...filters, module: e.target.value, page: 1 })}
              className="w-full px-4 py-2 bg-dark-700 text-white rounded-lg border border-dark-600"
            >
              <option value="">All Modules</option>
              {moduleOptions.map(mod => (
                <option key={mod.value} value={mod.value}>{mod.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Lessons Grid */}
      {loading ? (
        <div className="text-center text-gray-400">Loading lessons...</div>
      ) : lessons.length === 0 ? (
        <div className="text-center text-gray-400">No lessons found</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lessons.map(lesson => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              isCompleted={progress.some(p => p.lesson_id === lesson.id && p.completed)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
