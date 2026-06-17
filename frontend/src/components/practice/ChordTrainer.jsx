import React, { useState, useEffect } from 'react';
import { chordService } from '../../services/api';

export default function ChordTrainer() {
  const [chords, setChords] = useState([]);
  const [currentChord, setCurrentChord] = useState(null);
  const [score, setScore] = useState(0);
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChords();
  }, []);

  const loadChords = async () => {
    try {
      const response = await chordService.getChords({ difficulty: 'beginner', limit: 20 });
      const chordList = response.data.data || [];
      setChords(chordList);
      if (chordList.length > 0) {
        selectRandomChord(chordList);
      }
    } catch (error) {
      console.error('Error loading chords:', error);
    } finally {
      setLoading(false);
    }
  };

  const selectRandomChord = (chordList) => {
    const randomChord = chordList[Math.floor(Math.random() * chordList.length)];
    setCurrentChord(randomChord);
    
    // Create options
    const shuffledChords = [...chordList].sort(() => Math.random() - 0.5);
    const selected = shuffledChords.slice(0, 4);
    if (!selected.some(c => c.id === randomChord.id)) {
      selected[0] = randomChord;
    }
    setOptions(selected.sort(() => Math.random() - 0.5));
  };

  const handleAnswer = (selectedChord) => {
    if (selectedChord.id === currentChord.id) {
      setScore(score + 1);
    }
    selectRandomChord(chords);
  };

  if (loading || !currentChord) return <div className="text-center text-gray-400">Loading...</div>;

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <p className="text-gray-400 mb-2">Identify this chord</p>
        <div className="bg-dark-700 rounded-lg p-8 mb-4 flex items-center justify-center h-40">
          {currentChord.diagram_url ? (
            <img src={currentChord.diagram_url} alt="Chord" className="max-h-full max-w-full" />
          ) : (
            <span className="text-gray-500">Chord Diagram</span>
          )}
        </div>
      </div>

      <div className="p-4 bg-dark-700 rounded-lg text-center">
        <p className="text-gray-400 text-sm mb-1">Score</p>
        <p className="text-3xl font-bold text-guitar-400">{score}</p>
      </div>

      <div className="space-y-2">
        {options.map(chord => (
          <button
            key={chord.id}
            onClick={() => handleAnswer(chord)}
            className="w-full px-4 py-3 bg-dark-700 hover:bg-guitar-600 text-white rounded-lg transition text-lg font-medium"
          >
            {chord.name}
          </button>
        ))}
      </div>

      <button
        onClick={loadChords}
        className="w-full px-4 py-2 bg-dark-700 hover:bg-dark-600 text-white rounded-lg transition"
      >
        New Quiz
      </button>
    </div>
  );
}
