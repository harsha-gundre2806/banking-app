import React from 'react';
import Input from '../components/ui/Input';

export default function Transactions() {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex list-none p-0 text-blue-700 font-medium">
          <li className="flex items-center">
            <a href="/dashboard" className="hover:underline">Home</a>
            <span className="mx-2" aria-hidden="true">/</span>
          </li>
          <li className="text-gray-600" aria-current="page">Transaction History</li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold mb-6">Transaction History</h1>
      
      <div className="mb-8">
        <Input 
          id="search-tx" 
          label="Find a transaction" 
          placeholder="Search by name or amount..." 
          instruction="Type at least 3 characters to filter"
        />
      </div>

      <div role="region" aria-live="polite" className="bg-white border-2 border-gray-200 rounded-lg">
        {/* Transaction entries would be mapped here */}
        <p className="p-10 text-center text-gray-500 italic">Showing all transactions from the last 30 days.</p>
      </div>
    </div>
  );
}