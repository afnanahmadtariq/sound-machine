import React from 'react';
import { VolumeIcon, Volume2Icon, XIcon } from 'lucide-react';
export function MixingControls({
  activeSounds,
  updateSoundVolume,
  masterVolume,
  setMasterVolume
}) {
  return <div className="bg-gray-800/50 rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-4">Active Sounds</h2>
      {activeSounds.length === 0 ? <div className="text-gray-400 text-center py-6">
          Select sounds from the library to mix
        </div> : <div className="space-y-4">
          {activeSounds.map(sound => <div key={sound.id} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full ${sound.color} flex items-center justify-center flex-shrink-0`}>
                {typeof sound.icon === 'function' ? <span className="text-sm">{sound.icon()}</span> : <sound.icon size={16} />}
              </div>
              <div className="flex-grow">
                <div className="flex justify-between text-xs mb-1">
                  <span>{sound.name}</span>
                  <span>{sound.volume}%</span>
                </div>
                <input type="range" min="0" max="100" value={sound.volume} onChange={e => updateSoundVolume(sound.id, parseInt(e.target.value))} className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer" />
              </div>
              <button className="p-1 rounded-full hover:bg-gray-700">
                <XIcon size={16} className="text-gray-400" />
              </button>
            </div>)}
          <div className="pt-4 mt-4 border-t border-gray-700">
            <div className="flex items-center gap-3">
              <VolumeIcon size={20} className="text-gray-400" />
              <div className="flex-grow">
                <div className="flex justify-between text-xs mb-1">
                  <span>Master Volume</span>
                  <span>{masterVolume}%</span>
                </div>
                <input type="range" min="0" max="100" value={masterVolume} onChange={e => setMasterVolume(parseInt(e.target.value))} className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer" />
              </div>
              <Volume2Icon size={20} className="text-gray-400" />
            </div>
          </div>
        </div>}
    </div>;
}