import React, { useState } from 'react';
import { SaveIcon } from 'lucide-react';
export function Presets({
  activeSounds
}) {
  const [presets] = useState([{
    id: 1,
    name: 'Rainy Forest',
    sounds: ['rain', 'forest']
  }, {
    id: 2,
    name: 'Beach Day',
    sounds: ['ocean', 'wind']
  }]);
  const savePreset = () => {
    // In a real app, this would save the current mix to the presets
    alert('Preset saved!');
  };
  return <div className="flex-1">
      <button onClick={savePreset} disabled={activeSounds.length === 0} className={`w-full rounded-lg p-3 flex items-center justify-center gap-2 ${activeSounds.length > 0 ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 opacity-50 cursor-not-allowed'}`}>
        <SaveIcon size={18} />
        <span>Save Preset</span>
      </button>
    </div>;
}