import React from 'react';
import AccessibleIcon from '../components/ui/AccessibleIcon';
import { ArrowUpRight, ArrowDownLeft, AlertCircle } from 'lucide-react';

export default function TransactionList({ transactions, isSimplified }) {
  return (
    <section aria-label="Transaction History" className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">
        {isSimplified ? "Money History" : "Recent Transactions"}
      </h2>
      
      <ul className="divide-y-2 divide-gray-200">
        {transactions.map((tx) => (
          <li 
            key={tx.id} 
            className="py-4 flex justify-between items-center focus-within:bg-blue-50 p-2 rounded"
          >
            <div className="flex items-center gap-4">
              {/* Non-Color Indicator: Icon + Color + Text */}
              <div className={`p-2 rounded-full ${tx.amount > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                <AccessibleIcon 
                  icon={tx.amount > 0 ? ArrowDownLeft : ArrowUpRight} 
                  label={tx.amount > 0 ? "Money Received" : "Money Sent"} 
                />
              </div>
              <div>
                <p className="font-bold text-lg">{tx.merchant}</p>
                <p className="text-sm text-gray-600">{tx.date}</p>
              </div>
            </div>

            <div className="text-right">
              <p className={`text-xl font-black ${tx.amount > 0 ? 'text-green-700' : 'text-gray-900'}`}>
                {tx.amount > 0 ? '+' : ''}{tx.amount} USD
              </p>
              {tx.status === 'pending' && (
                <span className="flex items-center gap-1 text-sm font-medium text-amber-700">
                  <AlertCircle size={14} /> {isSimplified ? "Processing" : "Pending"}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}