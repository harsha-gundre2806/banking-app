import { useState } from "react";
import AccessibleIcon from "../ui/AccessibleIcon";
import { Home, ArrowRightLeft, User, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Dashboard", icon: Home, href: "/dashboard" },
    { name: "Transfers", icon: ArrowRightLeft, href: "/transfers" },
    { name: "Profile", icon: User, href: "/profile" },
  ];

  return (
    <nav
      className="bg-blue-900 text-white shadow-md"
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 text-xl font-bold">
          <span className="bg-white text-blue-900 px-2 py-1 rounded">
            SafeBank
          </span>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map(({ name, icon: Icon, href }) => (
            <li key={name}>
              <a
                href={href}
                className="flex items-center gap-2 font-medium rounded-md px-2 py-1
                           hover:bg-blue-800 focus:outline-none focus-visible:ring-4
                           focus-visible:ring-yellow-400"
              >
                <AccessibleIcon label={name}>
                  <Icon size={20} />
                </AccessibleIcon>
                {name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul
          className="md:hidden bg-blue-800 border-t border-blue-700"
          role="menu"
        >
          {navLinks.map(({ name, icon: Icon, href }) => (
            <li key={name}>
              <a
                href={href}
                role="menuitem"
                className="flex items-center gap-3 px-6 py-4
                           hover:bg-blue-700 focus:outline-none focus-visible:ring-4
                           focus-visible:ring-yellow-400"
                onClick={() => setOpen(false)}
              >
                <AccessibleIcon label={name}>
                  <Icon size={20} />
                </AccessibleIcon>
                {name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
