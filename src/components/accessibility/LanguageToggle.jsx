import React from 'react';

export default function LanguageToggle({ isSimplified, onToggle }) {
  return (
    <div className="flex flex-col gap-2 p-4 bg-gray-50 border-l-4 border-blue-600 rounded">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-lg">Simplified Language</h3>
          <p className="text-sm text-gray-600">Replaces complex banking words with easier terms.</p>
        </div>
        <button
          onClick={onToggle}
          role="switch"
          aria-checked={isSimplified}
          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:ring-4 focus:ring-blue-500 outline-none
            ${isSimplified ? 'bg-green-600' : 'bg-gray-400'}`}
        >
          <span className="sr-only">Enable simplified language</span>
          <span
            className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform 
              ${isSimplified ? 'translate-x-7' : 'translate-x-1'}`}
          />
        </button>
      </div>
    </div>
  );
}