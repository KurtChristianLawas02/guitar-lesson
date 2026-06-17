import React, { useState, useEffect } from 'react';
import { chordService } from '../services/api';
import ChordCard from '../components/ChordCard';

export default function ChordsPage() {
  const [chords, setChords] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    difficulty: '',
    chordType: ''
  });

  useEffect(() => {
    if (searchQuery) {
      searchChords();
    } else {
      loadChords();
    }
  }, [searchQuery, filters]);

  const loadChords = async () => {
    try {
      setLoading(true);
      const response = await chordService.getChords({
        difficulty: filters.difficulty || undefined,
        chordType: filters.chordType || undefined,
        limit: 100
      });
      setChords(response.data.data || []);
    } catch (error) {
      console.error('Error loading chords:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchChords = async () => {
    try {
      setLoading(true);
      const response = await chordService.searchChord(searchQuery);
      setChords(response.data.data || []);
    } catch (error) {
      console.error('Error searching chords:', error);
    } finally {
      setLoading(false);
    }
  };

  const chordTypes = ['major', 'minor', '7th', 'suspended', 'diminished', 'augmented'];
  const difficulties = ['beginner', 'intermediate', 'advanced'];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Chord Library</h1>

      {/* Search and Filters */}
      <div className="bg-dark-800 rounded-lg p-6 space-y-4">
        <div>
          <label className="block text-white mb-2">Search Chord</label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="e.g., C major, Dm, G7..."
            className="w-full px-4 py-2 bg-dark-700 text-white rounded-lg border border-dark-600 placeholder-gray-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-white mb-2">Chord Type</label>
            <select
              value={filters.chordType}
              onChange={(e) => setFilters({ ...filters, chordType: e.target.value })}
              className="w-full px-4 py-2 bg-dark-700 text-white rounded-lg border border-dark-600"
            >
              <option value="">All Types</option>
              {chordTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-white mb-2">Difficulty</label>
            <select
              value={filters.difficulty}
              onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
              className="w-full px-4 py-2 bg-dark-700 text-white rounded-lg border border-dark-600"
            >
              <option value="">All Levels</option>
              {difficulties.map(diff => (
                <option key={diff} value={diff}>{diff}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Chords Grid */}
      {loading ? (
        <div className="text-center text-gray-400">Loading chords...</div>
      ) : chords.length === 0 ? (
        <div className="text-center text-gray-400">No chords found</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {chords.map(chord => (
            <ChordCard key={chord.id} chord={chord} />
          ))}
        </div>
      )}
    </div>
  );
}
