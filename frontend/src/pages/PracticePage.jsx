import React, { useState, useEffect } from 'react';
import Metronome from '../components/practice/Metronome';
import Tuner from '../components/practice/Tuner';
import ChordTrainer from '../components/practice/ChordTrainer';
import ScaleTrainer from '../components/practice/ScaleTrainer';

export default function PracticePage() {
  const [activeTool, setActiveTool] = useState('metronome');

  const tools = [
    { id: 'metronome', label: 'Metronome', icon: '⏱️' },
    { id: 'tuner', label: 'Guitar Tuner', icon: '🎵' },
    { id: 'chord-trainer', label: 'Chord Trainer', icon: '🎸' },
    { id: 'scale-trainer', label: 'Scale Trainer', icon: '📊' }
  ];

  const renderTool = () => {
    switch (activeTool) {
      case 'metronome':
        return <Metronome />;
      case 'tuner':
        return <Tuner />;
      case 'chord-trainer':
        return <ChordTrainer />;
      case 'scale-trainer':
        return <ScaleTrainer />;
      default:
        return <Metronome />;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Practice Tools</h1>

      {/* Tool Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tools.map(tool => (
          <button
            key={tool.id}
            onClick={() => setActiveTool(tool.id)}
            className={`p-4 rounded-lg text-center transition ${
              activeTool === tool.id
                ? 'bg-guitar-600 text-white'
                : 'bg-dark-800 text-gray-300 hover:bg-dark-700'
            }`}
          >
            <div className="text-2xl mb-2">{tool.icon}</div>
            <div className="text-sm font-medium">{tool.label}</div>
          </button>
        ))}
      </div>

      {/* Tool Content */}
      <div className="bg-dark-800 rounded-lg p-6 border border-dark-700">
        {renderTool()}
      </div>
    </div>
  );
}
