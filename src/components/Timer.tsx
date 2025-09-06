import React, { useState } from 'react';
import { ClockIcon } from 'lucide-react';
export function Timer() {
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState(30);
  return <div className="relative flex-1">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full bg-gray-800 rounded-lg p-3 flex items-center justify-center gap-2">
        <ClockIcon size={18} />
        <span>{time} min</span>
      </button>
      {isOpen && <div className="absolute bottom-full mb-2 w-full bg-gray-800 rounded-lg p-3 shadow-lg">
          <div className="text-sm font-medium mb-2">Sleep Timer</div>
          <div className="flex gap-2">
            {[15, 30, 45, 60].map(minutes => <button key={minutes} onClick={() => {
          setTime(minutes);
          setIsOpen(false);
        }} className={`flex-1 py-1 rounded ${time === minutes ? 'bg-blue-600' : 'bg-gray-700'}`}>
                {minutes}
              </button>)}
          </div>
        </div>}
    </div>;
}