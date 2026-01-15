import React from 'react';
import TransactionList from '../containers/TransactionList';
import ChartSonifier from '../containers/ChartSonifier';
import Button from '../components/ui/Button';

export default function Dashboard({ isSimplified }) {
  const mockData = [{ amount: 400 }, { amount: 800 }, { amount: 200 }, { amount: 900 }];

  return (
    <div className="space-y-8 max-w-4xl mx-auto p-4">
      <header className="bg-blue-900 text-white p-8 rounded-2xl shadow-xl">
        <h1 className="text-sm uppercase tracking-widest opacity-80">
          {isSimplified ? "My Money" : "Total Balance"}
        </h1>
        <p className="text-5xl font-black mt-2">$12,450.00</p>
        <div className="flex gap-4 mt-6">
          <Button variant="primary" className="bg-yellow-400 text-blue-900 hover:bg-yellow-500">
            {isSimplified ? "Send Money" : "Transfer"}
          </Button>
        </div>
      </header>

      <section aria-label="Spending Insights">
        <ChartSonifier data={mockData} />
      </section>

      <TransactionList isSimplified={isSimplified} transactions={[
        { id: 1, merchant: 'Grocery Store', amount: -65.00, date: 'Oct 24', status: 'complete' },
        { id: 2, merchant: 'Salary Deposit', amount: 3000.00, date: 'Oct 23', status: 'complete' }
      ]} />
    </div>
  );
}