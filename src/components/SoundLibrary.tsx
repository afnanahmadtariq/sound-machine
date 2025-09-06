import React from 'react';
import { CloudRainIcon, WavesIcon, FlameIcon, MountainIcon, SunIcon, MoonIcon, WindIcon, CloudLightningIcon } from 'lucide-react';
export function SoundLibrary({
  category,
  toggleSound,
  activeSounds
}) {
  const soundLibrary = {
    nature: [{
      id: 'rain',
      name: 'Rain',
      icon: CloudRainIcon,
      color: 'bg-blue-600'
    }, {
      id: 'ocean',
      name: 'Ocean Waves',
      icon: WavesIcon,
      color: 'bg-cyan-600'
    }, {
      id: 'fire',
      name: 'Fireplace Crackle',
      icon: FlameIcon,
      color: 'bg-orange-600'
    }, {
      id: 'forest',
      name: 'Forest',
      icon: MountainIcon,
      color: 'bg-green-700'
    }, {
      id: 'thunder',
      name: 'Thunder',
      icon: CloudLightningIcon,
      color: 'bg-indigo-700'
    }, {
      id: 'wind',
      name: 'Wind',
      icon: WindIcon,
      color: 'bg-blue-400'
    }, {
      id: 'day',
      name: 'Daytime',
      icon: SunIcon,
      color: 'bg-yellow-500'
    }, {
      id: 'night',
      name: 'Night',
      icon: MoonIcon,
      color: 'bg-indigo-900'
    }],
    ambiance: [{
      id: 'cafe',
      name: 'Café',
      icon: () => '☕',
      color: 'bg-amber-700'
    }, {
      id: 'city',
      name: 'City Streets',
      icon: () => '🏙️',
      color: 'bg-gray-600'
    }, {
      id: 'office',
      name: 'Office',
      icon: () => '💼',
      color: 'bg-blue-800'
    }, {
      id: 'train',
      name: 'Train',
      icon: () => '🚂',
      color: 'bg-green-600'
    }],
    music: [{
      id: 'piano',
      name: 'Piano',
      icon: () => '🎹',
      color: 'bg-purple-700'
    }, {
      id: 'guitar',
      name: 'Guitar',
      icon: () => '🎸',
      color: 'bg-red-700'
    }, {
      id: 'meditation',
      name: 'Meditation',
      icon: () => '🧘',
      color: 'bg-teal-600'
    }, {
      id: 'lofi',
      name: 'Lo-Fi',
      icon: () => '🎧',
      color: 'bg-pink-700'
    }],
    asmr: [{
      id: 'typing',
      name: 'Typing',
      icon: () => '⌨️',
      color: 'bg-gray-700'
    }, {
      id: 'pages',
      name: 'Page Turning',
      icon: () => '📖',
      color: 'bg-amber-600'
    }, {
      id: 'whisper',
      name: 'Whispers',
      icon: () => '👄',
      color: 'bg-pink-600'
    }, {
      id: 'tapping',
      name: 'Tapping',
      icon: () => '👆',
      color: 'bg-purple-800'
    }]
  };
  const sounds = soundLibrary[category] || [];
  return <div className="mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold capitalize">{category}</h2>
        <div className="text-sm text-gray-400">
          <span className="px-2 py-1 rounded bg-gray-800">White Sounds</span>
        </div>
      </div>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
        {sounds.map(sound => {
        const isActive = activeSounds.some(s => s.id === sound.id);
        return <div key={sound.id} className="flex flex-col items-center">
              <button onClick={() => toggleSound(sound)} className={`w-16 h-16 rounded-lg mb-1 overflow-hidden relative ${isActive ? 'ring-2 ring-offset-2 ring-offset-gray-900 ring-' + sound.color.replace('bg-', '') : 'opacity-80'}`}>
                <div className={`absolute inset-0 ${sound.color} opacity-40`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  {typeof sound.icon === 'function' ? <span className="text-2xl">{sound.icon()}</span> : <sound.icon size={24} />}
                </div>
              </button>
              <span className="text-xs text-center">{sound.name}</span>
            </div>;
      })}
      </div>
    </div>;
}