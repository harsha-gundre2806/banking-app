import AccessibleIcon from "../components/ui/AccessibleIcon";
import { ArrowUpRight, ArrowDownLeft, AlertCircle } from "lucide-react";

export default function TransactionList({ transactions = [], isSimplified }) {
  return (
    <section aria-label="Transaction History" className="space-y-6">
      <h2 className="text-2xl font-bold">
        {isSimplified ? "Money History" : "Recent Transactions"}
      </h2>

      <ul className="divide-y divide-gray-200 bg-white rounded-xl shadow-sm">
        {transactions.map((tx) => {
          const isCredit = tx.amount > 0;
          const Icon = isCredit ? ArrowDownLeft : ArrowUpRight;

          return (
            <li
              key={tx.id}
              className="flex items-center justify-between p-4
                         hover:bg-blue-50 focus-within:bg-blue-50 transition"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`p-3 rounded-full ${
                    isCredit
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  <AccessibleIcon label={isCredit ? "Money received" : "Money sent"}>
                    <Icon size={20} />
                  </AccessibleIcon>
                </div>

                <div>
                  <p className="font-semibold text-lg">{tx.merchant}</p>
                  <p className="text-sm text-gray-500">{tx.date}</p>
                </div>
              </div>

              <div className="text-right space-y-1">
                <p
                  className={`text-xl font-bold ${
                    isCredit ? "text-green-700" : "text-gray-900"
                  }`}
                >
                  {isCredit ? "+" : ""}
                  {tx.amount} USD
                </p>

                {tx.status === "pending" && (
                  <span className="flex items-center gap-1 text-sm text-amber-700 font-medium">
                    <AlertCircle size={14} />
                    {isSimplified ? "Processing" : "Pending"}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
