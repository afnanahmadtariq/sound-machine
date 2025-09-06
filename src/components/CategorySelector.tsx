import React from 'react';
import { CloudSunIcon, MusicIcon, HeadphonesIcon, SparklesIcon } from 'lucide-react';
export function CategorySelector({
  activeCategory,
  setActiveCategory
}) {
  const categories = [{
    id: 'nature',
    name: 'Nature',
    icon: CloudSunIcon,
    color: 'bg-indigo-600'
  }, {
    id: 'ambiance',
    name: 'Ambiance',
    icon: SparklesIcon,
    color: 'bg-yellow-700'
  }, {
    id: 'music',
    name: 'Music',
    icon: MusicIcon,
    color: 'bg-red-600'
  }, {
    id: 'asmr',
    name: 'ASMR',
    icon: HeadphonesIcon,
    color: 'bg-purple-600'
  }];
  return <div className="flex justify-center gap-4 md:gap-8 py-4">
      {categories.map(category => <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`flex flex-col items-center`}>
          <div className={`w-14 h-14 rounded-full ${category.color} flex items-center justify-center mb-2 transition-all ${activeCategory === category.id ? 'ring-2 ring-white' : 'opacity-80'}`}>
            <category.icon size={24} />
          </div>
          <span className="text-sm">{category.name}</span>
        </button>)}
    </div>;
}