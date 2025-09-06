import React, { useState } from 'react';
import { SoundLibrary } from './SoundLibrary';
import { MixingControls } from './MixingControls';
import { SoundVisualizer } from './SoundVisualizer';
import { CategorySelector } from './CategorySelector';
import { Header } from './Header';
import { Timer } from './Timer';
import { Presets } from './Presets';
import { PlusIcon, MenuIcon, PowerIcon } from 'lucide-react';
export function SoundMachine() {
  const [activeSounds, setActiveSounds] = useState([]);
  const [activeCategory, setActiveCategory] = useState('nature');
  const [masterVolume, setMasterVolume] = useState(70);
  const [isPlaying, setIsPlaying] = useState(false);
  const toggleSound = sound => {
    if (activeSounds.some(s => s.id === sound.id)) {
      setActiveSounds(activeSounds.filter(s => s.id !== sound.id));
    } else {
      setActiveSounds([...activeSounds, {
        ...sound,
        volume: 50
      }]);
    }
  };
  const updateSoundVolume = (id, volume) => {
    setActiveSounds(activeSounds.map(sound => sound.id === id ? {
      ...sound,
      volume
    } : sound));
  };
  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };
  return <div className="max-w-5xl mx-auto px-4 py-6">
      <Header />
      <div className="mt-6 flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-2/3">
          <div className="relative">
            <SoundVisualizer isPlaying={isPlaying} activeSounds={activeSounds} />
            <div className="absolute top-0 left-0 right-0">
              <CategorySelector activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
            </div>
            <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
              <button onClick={togglePlay} className={`p-3 rounded-full ${isPlaying ? 'bg-red-500/20' : 'bg-green-500/20'} mb-6`}>
                <PowerIcon size={24} className={isPlaying ? 'text-red-400' : 'text-green-400'} />
              </button>
              <div className="h-24 bg-gray-800/50 rounded-full flex flex-col items-center justify-center">
                <div className="w-1 h-10 bg-gray-700 rounded-full mb-2"></div>
                <div className="w-6 h-6 rounded-full bg-white"></div>
                <div className="w-1 h-10 bg-gray-700 rounded-full mt-2"></div>
              </div>
            </div>
          </div>
          <SoundLibrary category={activeCategory} toggleSound={toggleSound} activeSounds={activeSounds} />
        </div>
        <div className="w-full md:w-1/3">
          <MixingControls activeSounds={activeSounds} updateSoundVolume={updateSoundVolume} masterVolume={masterVolume} setMasterVolume={setMasterVolume} />
          <div className="flex gap-4 mt-6">
            <Timer />
            <Presets activeSounds={activeSounds} />
          </div>
        </div>
      </div>
    </div>;
}