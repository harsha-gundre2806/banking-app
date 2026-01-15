import React from 'react';

export default function Footer() {
  return (
    <footer 
      className="bg-gray-100 border-t-4 border-blue-800 p-8 mt-auto" 
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-xl font-bold mb-4">SafeBank Accessibility</h2>
          <p className="text-gray-700 leading-relaxed">
            Designed for everyone. Supporting visual, motor, and cognitive needs. [cite: 31, 102]
          </p>
        </div>
        
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <a href="/help" className="text-blue-700 underline focus:ring-2 focus:ring-blue-500">
                Help & Support
              </a>
            </li>
            <li>
              <a href="/security" className="text-blue-700 underline focus:ring-2 focus:ring-blue-500">
                Security Information
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Contact</h2>
          <p className="text-gray-700">24/7 Support: 1-800-SAFE-BANK</p>
          <p className="text-sm mt-4 text-gray-500">
            © 2026 SafeBank. Built for Enable Ideathon. [cite: 4]
          </p>
        </div>
      </div>
    </footer>
  );
}