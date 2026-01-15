import Input from "../components/ui/Input";

export default function Transactions() {
  return (
    <main className="max-w-4xl mx-auto p-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex text-blue-700 font-medium">
          <li>
            <a href="/dashboard" className="hover:underline">
              Home
            </a>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
          </li>
          <li aria-current="page" className="text-gray-600">
            Transaction History
          </li>
        </ol>
      </nav>

      <h1 className="text-3xl font-bold mb-6">Transaction History</h1>

      <div className="mb-8">
        <Input
          id="search-tx"
          label="Find a transaction"
          placeholder="Search by name or amount"
        />
      </div>

      <section
        role="region"
        aria-live="polite"
        className="bg-white border rounded-xl p-10 text-center text-gray-500 italic"
      >
        Showing all transactions from the last 30 days.
      </section>
    </main>
  );
}
