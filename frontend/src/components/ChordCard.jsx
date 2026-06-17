import React, { useState } from 'react';

export default function ChordCard({ chord }) {
  const [playingAudio, setPlayingAudio] = useState(false);

  const handlePlayAudio = () => {
    if (chord.audio_url) {
      setPlayingAudio(true);
      const audio = new Audio(chord.audio_url);
      audio.onended = () => setPlayingAudio(false);
      audio.play();
    }
  };

  let fingerPlacement = [];
  try {
    fingerPlacement = JSON.parse(chord.finger_placement || '[]');
  } catch (e) {
    fingerPlacement = [];
  }

  return (
    <div className="bg-dark-800 rounded-lg p-4 border border-dark-700 hover:border-guitar-600 transition">
      <div className="text-center mb-4">
        <h3 className="text-lg font-bold text-white">{chord.name}</h3>
        <p className="text-sm text-guitar-400">{chord.chord_type}</p>
      </div>

      {/* Chord Diagram Placeholder */}
      {chord.diagram_url ? (
        <img 
          src={chord.diagram_url} 
          alt={chord.name}
          className="w-full h-32 object-cover rounded-lg mb-4"
        />
      ) : (
        <div className="w-full h-32 bg-dark-700 rounded-lg mb-4 flex items-center justify-center text-gray-500">
          Chord Diagram
        </div>
      )}

      {/* Audio Button */}
      {chord.audio_url && (
        <button
          onClick={handlePlayAudio}
          disabled={playingAudio}
          className="w-full px-3 py-2 bg-guitar-600 hover:bg-guitar-700 text-white rounded-lg text-sm mb-3 disabled:opacity-50"
        >
          {playingAudio ? '🔊 Playing...' : '▶️ Play Sound'}
        </button>
      )}

      {/* Finger Placement */}
      {fingerPlacement.length > 0 && (
        <div className="text-xs text-gray-400 space-y-1">
          <p className="font-medium text-white">Finger Placement:</p>
          {fingerPlacement.map((placement, idx) => (
            <p key={idx}>{placement}</p>
          ))}
        </div>
      )}

      {/* Difficulty Badge */}
      <div className="mt-3 text-center">
        <span className={`text-xs px-2 py-1 rounded ${
          chord.difficulty === 'beginner' ? 'bg-green-600' :
          chord.difficulty === 'intermediate' ? 'bg-yellow-600' :
          'bg-red-600'
        } text-white`}>
          {chord.difficulty}
        </span>
      </div>
    </div>
  );
}
