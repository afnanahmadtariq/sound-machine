import React from 'react';
export function SoundVisualizer({
  isPlaying,
  activeSounds
}) {
  return <div className="relative w-full aspect-square max-w-md mx-auto rounded-full bg-gray-900 flex items-center justify-center p-6 mb-6">
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-500 via-blue-500 to-purple-500 opacity-20"></div>
      <div className="absolute inset-4 rounded-full border border-gray-700"></div>
      <div className="absolute inset-16 rounded-full border border-gray-700"></div>
      {activeSounds.map((sound, index) => <div key={sound.id} className="absolute" style={{
      top: `${50 + 40 * Math.sin(index * (2 * Math.PI / activeSounds.length))}%`,
      left: `${50 + 40 * Math.cos(index * (2 * Math.PI / activeSounds.length))}%`,
      transform: 'translate(-50%, -50%)'
    }}>
          <div className={`w-6 h-6 rounded-full ${sound.color} opacity-80`}></div>
        </div>)}
      {isPlaying && <div className="w-3/4 h-1/2">
          <img src="/Gemini_Generated_Image_rcocourcocourcoc.png" alt="Sound wave visualization" className="w-full h-full object-contain" />
        </div>}
    </div>;
}