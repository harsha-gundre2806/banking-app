import React from 'react';
import AccessibleIcon from '../ui/AccessibleIcon';
// Assuming you use Lucide or similar for icons
import { Home, ArrowRightLeft, User, Menu } from 'lucide-react';

export default function Navbar() {
  const navLinks = [
    { name: 'Dashboard', icon: Home, href: '/dashboard' },
    { name: 'Transfers', icon: ArrowRightLeft, href: '/transfers' },
    { name: 'Profile', icon: User, href: '/profile' },
  ];

  return (
    <nav 
      className="bg-blue-800 text-white p-4 shadow-lg" 
      role="navigation" 
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Branding/Logo */}
        <div className="text-2xl font-bold flex items-center gap-2">
          <span className="bg-white text-blue-800 px-2 py-1 rounded">SafeBank</span>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="flex items-center gap-2 text-lg font-medium hover:underline focus:outline-none focus:ring-4 focus:ring-yellow-400 rounded-md p-1"
              >
                <AccessibleIcon icon={link.icon} aria-hidden="true" />
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Trigger - Simplified for Ideathon */}
        <button 
          className="md:hidden p-2 focus:ring-4 focus:ring-yellow-400"
          aria-label="Open menu"
        >
          <Menu size={32} />
        </button>
      </div>
    </nav>
  );
}