import React from 'react';

export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="absolute left-0 top-[-100%] z-[100] bg-yellow-400 text-black p-4 font-bold transition-all focus:top-0 focus:outline-none focus:ring-4 focus:ring-blue-900"
    >
      Skip to Main Content
    </a>
  );
}