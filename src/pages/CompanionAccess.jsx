import AccessibleIcon from "../components/ui/AccessibleIcon";
import { ShieldCheck, Eye, Lock } from "lucide-react";

export default function CompanionAccess() {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Banner */}
      <section
        className="bg-purple-50 border-2 border-purple-200 p-6 rounded-2xl flex gap-4"
        aria-labelledby="companion-title"
      >
        <AccessibleIcon label="Companion mode active">
          <ShieldCheck className="w-12 h-12 text-purple-700" />
        </AccessibleIcon>

        <div>
          <h1
            id="companion-title"
            className="text-xl font-bold text-purple-900"
          >
            Companion View-Only Mode
          </h1>
          <p className="text-purple-800 mt-1">
            You are monitoring the account for{" "}
            <span className="font-semibold">Sarah Johnson</span>.  
            You can view activity but cannot move funds.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Alerts */}
        <div className="bg-white p-6 border rounded-xl shadow-sm">
          <h2 className="font-bold mb-4 flex items-center gap-2">
            <Eye className="text-blue-600" />
            Watchlist Alerts
          </h2>

          <ul className="space-y-3">
            <li className="p-3 bg-red-50 text-red-800 rounded border border-red-200 font-medium">
              ⚠️ Unusual $1,000 ATM withdrawal blocked.
            </li>
            <li className="p-3 bg-green-50 text-green-800 rounded border border-green-200">
              ✓ Monthly rent paid successfully.
            </li>
          </ul>
        </div>

        {/* Disabled actions */}
        <div
          className="bg-gray-50 p-6 border-2 border-dashed rounded-xl opacity-70"
          aria-disabled="true"
        >
          <h2 className="font-bold mb-3 flex items-center gap-2">
            <Lock className="text-gray-500" />
            Quick Actions
          </h2>

          <p className="text-sm text-gray-500 italic">
            Actions are disabled in Companion Mode.
          </p>

          <button
            disabled
            className="mt-5 w-full py-3 bg-gray-300 text-gray-700 rounded cursor-not-allowed"
          >
            Transfer Funds (Disabled)
          </button>
        </div>
      </section>
    </main>
  );
}
