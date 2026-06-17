import React, { useState, useEffect } from 'react';

export default function Tuner() {
  const [notes] = useState(['E', 'A', 'D', 'G', 'B', 'E']);
  const [selectedString, setSelectedString] = useState(0);
  const [audioContext, setAudioContext] = useState(null);

  useEffect(() => {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    setAudioContext(context);
  }, []);

  const frequencies = {
    'E': 82.41,
    'A': 110.00,
    'D': 146.83,
    'G': 196.00,
    'B': 246.94,
    'E2': 329.63
  };

  const playNote = (noteIndex) => {
    if (!audioContext) return;
    
    const frequencies_arr = [82.41, 110.00, 146.83, 196.00, 246.94, 329.63];
    const frequency = frequencies_arr[noteIndex];

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1);
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <p className="text-gray-400 text-center">
        Click each string note to hear the correct pitch
      </p>

      <div className="space-y-3">
        {notes.map((note, index) => (
          <button
            key={index}
            onClick={() => {
              setSelectedString(index);
              playNote(index);
            }}
            className={`w-full px-4 py-4 rounded-lg font-medium transition text-white ${
              selectedString === index
                ? 'bg-guitar-600'
                : 'bg-dark-700 hover:bg-dark-600'
            }`}
          >
            String {index + 1} - {note}
          </button>
        ))}
      </div>

      <div className="p-4 bg-dark-700 rounded-lg space-y-2">
        <h3 className="text-white font-medium">Standard Tuning</h3>
        <div className="text-sm text-gray-400 space-y-1">
          <p>1st (High E): 329.63 Hz</p>
          <p>2nd (B): 246.94 Hz</p>
          <p>3rd (G): 196.00 Hz</p>
          <p>4th (D): 146.83 Hz</p>
          <p>5th (A): 110.00 Hz</p>
          <p>6th (Low E): 82.41 Hz</p>
        </div>
      </div>

      <div className="p-4 bg-dark-700 rounded-lg text-sm text-gray-300">
        <p className="font-medium mb-2">How to tune:</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>Click a string button to hear the reference pitch</li>
          <li>Pluck your guitar string</li>
          <li>Adjust the tuning peg until it sounds the same</li>
          <li>Repeat for all strings</li>
        </ol>
      </div>
    </div>
  );
}
