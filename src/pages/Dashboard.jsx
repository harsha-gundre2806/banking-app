import TransactionList from "../containers/TransactionList";
import ChartSonifier from "../containers/ChartSonifier";
import Button from "../components/ui/Button";

export default function Dashboard({ isSimplified }) {
  const mockData = [
    { amount: 400 },
    { amount: 800 },
    { amount: 200 },
    { amount: 900 },
  ];

  return (
    <main className="space-y-10 max-w-5xl mx-auto p-6">
      {/* Balance Card */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white p-8 rounded-3xl shadow-xl">
        <h1 className="text-sm uppercase tracking-widest opacity-80">
          {isSimplified ? "My Money" : "Total Balance"}
        </h1>

        <p className="text-5xl font-black mt-2">₹ 67,12,450.00</p>

        <Button
          variant="primary"
          className="mt-6 bg-yellow-400 text-blue-900 hover:bg-yellow-500"
        >
          {isSimplified ? "Send Money" : "Transfer"}
        </Button>
      </section>

      {/* Audio Chart */}
      <section aria-label="Spending insights">
        <ChartSonifier data={mockData} />
      </section>

      {/* Transactions */}
      <TransactionList
        isSimplified={isSimplified}
        transactions={[
          {
            id: 1,
            merchant: "Grocery Store",
            amount: -65,
            date: "Oct 24",
            status: "complete",
          },
          {
            id: 2,
            merchant: "Salary Deposit",
            amount: 3000,
            date: "Oct 23",
            status: "complete",
          },
        ]}
      />
    </main>
  );
}
