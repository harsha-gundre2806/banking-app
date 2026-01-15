import React from 'react';
import AccessibleIcon from "../components/ui/AccessibleIcon";
import { ShieldCheck, Eye, Lock } from 'lucide-react';

export default function CompanionAccess() {
  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="bg-purple-50 border-2 border-purple-200 p-6 rounded-2xl flex items-start gap-4">
        <ShieldCheck className="text-purple-700 w-12 h-12" />
        <div>
          <h1 className="text-xl font-bold text-purple-900">Companion "View-Only" Mode</h1>
          <p className="text-purple-800">You are monitoring this account for **Sarah Johnson**. You cannot move funds, only observe for safety.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 border-2 border-gray-100 rounded-xl">
          <h2 className="font-bold mb-4 flex items-center gap-2">
            <Eye className="text-blue-600" /> Watchlist Alerts
          </h2>
          <ul className="space-y-3">
            <li className="p-3 bg-red-50 text-red-800 rounded border border-red-100 font-medium">
              ⚠️ Unusual $1,000 ATM attempt blocked.
            </li>
            <li className="p-3 bg-green-50 text-green-800 rounded border border-green-100">
              ✓ Monthly rent paid successfully.
            </li>
          </ul>
        </div>

        <div className="bg-gray-50 p-6 border-2 border-dashed border-gray-300 rounded-xl opacity-75">
          <h2 className="font-bold mb-4 flex items-center gap-2">
            <Lock className="text-gray-500" /> Quick Actions
          </h2>
          <p className="text-sm text-gray-500 italic">Actions are disabled in Companion Mode. Contact the account holder to make changes.</p>
          <button disabled className="mt-4 w-full py-3 bg-gray-300 text-white rounded cursor-not-allowed">
            Transfer Funds (Disabled)
          </button>
        </div>
      </div>
    </div>
  );
}