import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../context/store';

export default function Sidebar() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isInstructor = user?.role === 'instructor' || user?.role === 'admin';

  return (
    <div className="bg-dark-900 border-r border-dark-700 w-64 h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-guitar-400">🎸 Guitar Lesson</div>

        {/* User Info */}
        {user && (
          <div className="p-4 bg-dark-800 rounded-lg border border-dark-700">
            <p className="text-white font-medium text-sm">{user.name}</p>
            <p className="text-guitar-400 text-xs capitalize">{user.role}</p>
          </div>
        )}

        {/* Navigation */}
        <nav className="space-y-2">
          <NavLink
            to="/dashboard"
            label="Dashboard"
            icon="📊"
            onClick={() => navigate('/dashboard')}
          />
          <NavLink
            to="/lessons"
            label="Lessons"
            icon="📚"
            onClick={() => navigate('/lessons')}
          />
          <NavLink
            to="/chords"
            label="Chord Library"
            icon="🎸"
            onClick={() => navigate('/chords')}
          />
          <NavLink
            to="/practice"
            label="Practice Tools"
            icon="⏱️"
            onClick={() => navigate('/practice')}
          />

          {isInstructor && (
            <>
              <hr className="border-dark-700 my-4" />
              <h3 className="text-xs font-bold text-gray-500 px-4 py-2">INSTRUCTOR</h3>
              <NavLink
                to="/instructor"
                label="Dashboard"
                icon="👨‍🏫"
                onClick={() => navigate('/instructor')}
              />
            </>
          )}
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

function NavLink({ to, label, icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-dark-800 rounded-lg transition flex items-center gap-2"
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}
