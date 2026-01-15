import { useState } from "react";
import {
  Home,
  CreditCard,
  Send,
  Eye,
  LogOut,
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import TransferMoney from "./pages/TransferMoney";
import CompanionAccess from "./pages/CompanionAccess";

import ContrastToggle from "./components/accessibility/ContrastToggle";
import LanguageToggle from "./components/accessibility/LanguageToggle";
import VoiceAssistant from "./components/accessibility/VoiceAssistant";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [isSimplified, setIsSimplified] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 text-gray-900">
      {/* APP LAYOUT */}
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="w-72 bg-gradient-to-b from-blue-900 to-blue-800 text-white flex flex-col shadow-2xl">
          {/* LOGO */}
          <div className="p-6 border-b border-blue-700">
            <h1 className="text-2xl font-black tracking-wide">
              Secure<span className="text-yellow-400">Bank</span>
            </h1>
            <p className="text-xs opacity-80 mt-1">
              Accessible Digital Banking
            </p>
          </div>

          {/* NAVIGATION */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            <NavButton
              icon={<Home />}
              label="Dashboard"
              active={page === "dashboard"}
              onClick={() => setPage("dashboard")}
            />

            <NavButton
              icon={<CreditCard />}
              label="Transactions"
              active={page === "transactions"}
              onClick={() => setPage("transactions")}
            />

            <NavButton
              icon={<Send />}
              label="Transfer Money"
              active={page === "transfer"}
              onClick={() => setPage("transfer")}
            />

            <NavButton
              icon={<Eye />}
              label="Companion Mode"
              active={page === "companion"}
              onClick={() => setPage("companion")}
            />
          </nav>

          {/* FOOTER CONTROLS */}
          <div className="p-4 border-t border-blue-700 space-y-4">
            <LanguageToggle
              isSimplified={isSimplified}
              onToggle={() => setIsSimplified(!isSimplified)}
            />

            <ContrastToggle />

            <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-200 hover:bg-red-600/20 transition">
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {page === "dashboard" && (
              <Dashboard isSimplified={isSimplified} />
            )}

            {page === "transactions" && <Transactions />}

            {page === "transfer" && <TransferMoney />}

            {page === "companion" && <CompanionAccess />}
          </div>
        </main>
      </div>

      {/* VOICE ASSISTANT FLOATING BUTTON */}
      <VoiceAssistant />
    </div>
  );
}

/* -------------------------------- */
/* NAV BUTTON COMPONENT */
/* -------------------------------- */

function NavButton({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-4 w-full px-4 py-3 rounded-xl font-medium transition-all
        ${
          active
            ? "bg-yellow-400 text-blue-900 shadow-lg"
            : "text-blue-100 hover:bg-blue-700/50"
        }`}
      aria-current={active ? "page" : undefined}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
