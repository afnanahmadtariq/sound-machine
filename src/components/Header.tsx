import React from 'react';
import { PlusIcon, MenuIcon } from 'lucide-react';
export function Header() {
  return <header className="flex items-center justify-between">
      <div className="flex items-center">
        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 flex items-center justify-center mr-3">
          <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 via-purple-400 to-red-400 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-white"></div>
            </div>
          </div>
        </div>
        <h1 className="text-2xl font-bold">Sound Machine</h1>
      </div>
      <div className="flex gap-4">
        <button className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gray-800">
          <PlusIcon size={20} />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center">
            1
          </span>
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800">
          <MenuIcon size={20} />
        </button>
      </div>
    </header>;
}