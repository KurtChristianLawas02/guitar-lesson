import React, { useState, useEffect } from 'react';
import { progressService, favoriteService, lessonService } from '../services/api';
import { useProgressStore } from '../context/store';
import ProgressCard from '../components/ProgressCard';
import ModuleCard from '../components/ModuleCard';

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const [modules, setModules] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setProgress } = useProgressStore();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [progressRes, favoritesRes] = await Promise.all([
        progressService.getProgress(),
        favoriteService.getFavorites()
      ]);

      setSummary(progressRes.data.data.summary);
      setProgress(progressRes.data.data.progress, progressRes.data.data.summary);
      setFavorites(favoritesRes.data.data || []);

      // Get module progress for all 3 modules
      const modulePromises = [1, 2, 3].map(module =>
        progressService.getModuleProgress(module)
      );
      const moduleResults = await Promise.all(modulePromises);
      setModules(moduleResults.map(r => r.data.data));
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center text-gray-400">Loading dashboard...</div>;

  const moduleNames = ['Beginner', 'Intermediate', 'Advanced'];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Dashboard</h1>

      {/* Summary Stats */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <ProgressCard
            title="Total Lessons"
            value={summary.totalLessons}
            icon="📚"
          />
          <ProgressCard
            title="Completed"
            value={summary.completedLessons}
            icon="✓"
          />
          <ProgressCard
            title="Overall Progress"
            value={`${summary.overallProgress}%`}
            icon="📈"
          />
          <ProgressCard
            title="Average Score"
            value={`${summary.averageScore}%`}
            icon="⭐"
          />
        </div>
      )}

      {/* Modules Progress */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <h2 className="text-xl font-bold text-white mb-4">Learning Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <ModuleCard
              key={module.module}
              title={moduleNames[index]}
              progress={module.progress}
              completed={module.completed}
              total={module.total}
            />
          ))}
        </div>
      </div>

      {/* Favorites */}
      {favorites.length > 0 && (
        <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
          <h2 className="text-xl font-bold text-white mb-4">Favorite Lessons</h2>
          <div className="space-y-2">
            {favorites.slice(0, 5).map(fav => (
              <div key={fav.lesson_id} className="p-3 bg-dark-700 rounded-lg hover:bg-dark-600 cursor-pointer flex justify-between">
                <span className="text-white">{fav.title}</span>
                <span className={`text-sm px-2 py-1 rounded ${
                  fav.level === 'beginner' ? 'bg-green-600' :
                  fav.level === 'intermediate' ? 'bg-yellow-600' :
                  'bg-red-600'
                } text-white`}>
                  {fav.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <h2 className="text-xl font-bold text-white mb-4">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/lessons" className="p-4 bg-dark-700 hover:bg-guitar-600 rounded-lg text-white text-center transition">
            Browse All Lessons
          </a>
          <a href="/chords" className="p-4 bg-dark-700 hover:bg-guitar-600 rounded-lg text-white text-center transition">
            Chord Library
          </a>
          <a href="/practice" className="p-4 bg-dark-700 hover:bg-guitar-600 rounded-lg text-white text-center transition">
            Practice Tools
          </a>
        </div>
      </div>
    </div>
  );
}
