import React, { useState, useEffect } from 'react';

export default function Metronome() {
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      const beatDuration = (60 / bpm) * 1000;
      interval = setInterval(() => {
        if (soundEnabled) {
          // Play metronome sound
          const audioContext = new (window.AudioContext || window.webkitAudioContext)();
          const oscillator = audioContext.createOscillator();
          const gainNode = audioContext.createGain();
          
          oscillator.connect(gainNode);
          gainNode.connect(audioContext.destination);
          
          oscillator.frequency.value = 1000;
          oscillator.type = 'sine';
          
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
          
          oscillator.start(audioContext.currentTime);
          oscillator.stop(audioContext.currentTime + 0.1);
        }
      }, beatDuration);
    }
    return () => clearInterval(interval);
  }, [isPlaying, bpm, soundEnabled]);

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="text-center">
        <div className="text-6xl font-bold text-guitar-400 mb-4">{bpm}</div>
        <p className="text-gray-400">BPM</p>
      </div>

      <div>
        <label className="block text-white mb-2">Tempo</label>
        <input
          type="range"
          min="40"
          max="240"
          value={bpm}
          onChange={(e) => setBpm(parseInt(e.target.value))}
          disabled={isPlaying}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>40</span>
          <span>240</span>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex-1 px-4 py-3 bg-guitar-600 hover:bg-guitar-700 text-white rounded-lg font-medium transition"
        >
          {isPlaying ? '⏹️ Stop' : '▶️ Start'}
        </button>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="sound"
          checked={soundEnabled}
          onChange={(e) => setSoundEnabled(e.target.checked)}
          className="cursor-pointer"
        />
        <label htmlFor="sound" className="text-white cursor-pointer">Sound enabled</label>
      </div>

      <div className="p-4 bg-dark-700 rounded-lg text-sm text-gray-300">
        <p className="font-medium mb-2">Tips:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Start slow (60-80 BPM) and gradually increase</li>
          <li>Focus on keeping steady rhythm</li>
          <li>Practice different time signatures</li>
        </ul>
      </div>
    </div>
  );
}
