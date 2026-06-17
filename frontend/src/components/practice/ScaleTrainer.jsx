import React, { useState } from 'react';

export default function ScaleTrainer() {
  const [selectedScale, setSelectedScale] = useState('major');
  const [tempo, setTempo] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);

  const scales = {
    major: [0, 2, 4, 5, 7, 9, 11, 12],
    minor: [0, 2, 3, 5, 7, 8, 10, 12],
    pentatonic: [0, 3, 5, 7, 10, 12],
    blues: [0, 3, 5, 6, 7, 10, 12]
  };

  const playScale = async () => {
    if (!isPlaying) {
      setIsPlaying(true);
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const scale = scales[selectedScale];
      const baseFrequency = 440; // A4
      const noteDuration = (60 / tempo) * 1000;

      for (let i = 0; i < scale.length; i++) {
        setTimeout(() => {
          const semitone = scale[i];
          const frequency = baseFrequency * Math.pow(2, semitone / 12);

          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();

          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);

          oscillator.frequency.value = frequency;
          oscillator.type = 'sine';

          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);

          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.4);
        }, i * noteDistance);
      }

      setTimeout(() => setIsPlaying(false), scale.length * noteDistance);
    }
  };

  const noteDistance = (60 / tempo) * 1000;

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div>
        <label className="block text-white mb-2">Scale Type</label>
        <select
          value={selectedScale}
          onChange={(e) => setSelectedScale(e.target.value)}
          disabled={isPlaying}
          className="w-full px-4 py-2 bg-dark-700 text-white rounded-lg border border-dark-600"
        >
          <option value="major">Major Scale</option>
          <option value="minor">Minor Scale</option>
          <option value="pentatonic">Pentatonic Scale</option>
          <option value="blues">Blues Scale</option>
        </select>
      </div>

      <div>
        <label className="block text-white mb-2">Tempo: {tempo} BPM</label>
        <input
          type="range"
          min="40"
          max="200"
          value={tempo}
          onChange={(e) => setTempo(parseInt(e.target.value))}
          disabled={isPlaying}
          className="w-full"
        />
      </div>

      <button
        onClick={playScale}
        disabled={isPlaying}
        className="w-full px-4 py-3 bg-guitar-600 hover:bg-guitar-700 text-white rounded-lg font-medium transition disabled:opacity-50"
      >
        {isPlaying ? '🔊 Playing...' : '▶️ Play Scale'}
      </button>

      <div className="p-4 bg-dark-700 rounded-lg text-sm text-gray-300">
        <p className="font-medium mb-2">Practice Tips:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Start at a slow tempo</li>
          <li>Follow the audio with your fingers</li>
          <li>Gradually increase the speed</li>
          <li>Focus on smooth transitions between notes</li>
        </ul>
      </div>
    </div>
  );
}
