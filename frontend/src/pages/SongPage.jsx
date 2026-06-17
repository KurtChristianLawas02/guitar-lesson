import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { songService } from '../services/api';

export default function SongPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [song, setSong] = useState(null);
  const [autoScroll, setAutoScroll] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSong();
  }, [id]);

  useEffect(() => {
    let interval;
    if (autoScroll) {
      interval = setInterval(() => {
        const container = document.getElementById('lyrics-container');
        if (container) {
          container.scrollTop += scrollSpeed;
        }
      }, 100);
    }
    return () => clearInterval(interval);
  }, [autoScroll, scrollSpeed]);

  const loadSong = async () => {
    try {
      setLoading(true);
      const response = await songService.getSong(id);
      setSong(response.data.data);
    } catch (error) {
      console.error('Error loading song:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center text-gray-400">Loading...</div>;
  if (!song) return <div className="text-center text-gray-400">Song not found</div>;

  return (
    <div className="space-y-6">
      {/* Song Header */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        <h1 className="text-3xl font-bold text-white">{song.title}</h1>
        <p className="text-guitar-400 mt-2">by {song.artist}</p>
        <div className="flex gap-4 mt-4">
          <span className={`px-3 py-1 rounded text-sm font-medium ${
            song.difficulty === 'beginner' ? 'bg-green-600' :
            song.difficulty === 'intermediate' ? 'bg-yellow-600' :
            'bg-red-600'
          } text-white`}>
            {song.difficulty}
          </span>
          {song.tempo && (
            <span className="px-3 py-1 bg-dark-700 text-gray-400 rounded text-sm">
              {song.tempo} BPM
            </span>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700 space-y-4">
        <div className="flex gap-4 items-center">
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              autoScroll
                ? 'bg-guitar-600 hover:bg-guitar-700 text-white'
                : 'bg-dark-700 hover:bg-dark-600 text-gray-300'
            }`}
          >
            {autoScroll ? '⏸️ Pause' : '▶️ Auto-Scroll'}
          </button>

          {autoScroll && (
            <div className="flex items-center gap-2">
              <label className="text-white text-sm">Speed:</label>
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.5"
                value={scrollSpeed}
                onChange={(e) => setScrollSpeed(parseFloat(e.target.value))}
                className="w-32"
              />
              <span className="text-gray-400 text-sm">{scrollSpeed}x</span>
            </div>
          )}
        </div>

        <div className="text-sm text-gray-400">
          Lyrics with chords. Blue text = chord names
        </div>
      </div>

      {/* Lyrics Display */}
      <div
        id="lyrics-container"
        className="bg-dark-800 rounded-lg p-6 border border-dark-700 h-96 overflow-y-auto"
      >
        <div className="whitespace-pre-wrap font-mono text-white space-y-2">
          {song.lyrics_with_chords.split('\n').map((line, idx) => (
            <div key={idx}>
              {line.split(/(\[.*?\])/g).map((part, i) => (
                part.startsWith('[') && part.endsWith(']') ? (
                  <span key={i} className="text-blue-400 font-bold">
                    {part.slice(1, -1)}
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                )
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 bg-dark-700 hover:bg-dark-600 text-white rounded-lg transition"
      >
        Back
      </button>
    </div>
  );
}
