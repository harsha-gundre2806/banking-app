import { useState, useEffect } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import useAriaAnnounce from "../hooks/useAriaAnnounce";
import useKeyboardFocus from "../hooks/useKeyboardFocus";

export default function TransferMoney() {
  const [step, setStep] = useState(1);

  // Form state
  const [recipient, setRecipient] = useState("");
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");

  const { announce, AnnouncementRegion } = useAriaAnnounce();
  const { moveFocus } = useKeyboardFocus();

  /* ----------------------------------
     1️⃣ MOVE FOCUS ONLY WHEN STEP CHANGES
  ---------------------------------- */
  useEffect(() => {
    moveFocus(`step-heading-${step}`);
  }, [step, moveFocus]);

  /* ----------------------------------
     2️⃣ ANNOUNCE STEP CHANGES ONLY
  ---------------------------------- */
  useEffect(() => {
    if (step === 2) {
      announce(
        `Step 2 of 3. Review transfer of ${amount} dollars to ${recipient}.`
      );
    }

    if (step === 3) {
      announce(
        `Transfer successful. ${amount} dollars sent to ${recipient}.`,
        "assertive"
      );
    }
  }, [step, recipient, amount, announce]);

  return (
    <main className="max-w-md mx-auto p-6 bg-white dark:bg-gray-900 dark:text-white rounded-3xl shadow-2xl border">
      <AnnouncementRegion />

      {/* Progress bar */}
      <div
        className="mb-8 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={(step / 3) * 100}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label={`Step ${step} of 3`}
      >
        <div
          className="h-full bg-blue-600 transition-all duration-500"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStep(2);
          }}
          className="space-y-6"
        >
          <h1
            id="step-heading-1"
            tabIndex="-1"
            className="text-2xl font-bold focus:outline-none"
          >
            Who are you paying?
          </h1>

          <Input
            id="name"
            label="Recipient Name"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            required
          />

          <Input
            id="account"
            label="Account Number"
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            pattern="\d{10}"
            required
          />

          <Input
            id="amount"
            label="Amount (USD)"
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <Button type="submit" className="w-full">
            Review Details
          </Button>
        </form>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <section className="space-y-6">
          <h1
            id="step-heading-2"
            tabIndex="-1"
            className="text-2xl font-bold text-amber-600 focus:outline-none"
          >
            Confirm Transfer
          </h1>

          <div className="p-4 bg-amber-50 dark:bg-amber-900/30 rounded-xl border">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              You are sending
            </p>
            <p className="text-4xl font-black">${amount}</p>
            <p className="mt-3">
              To <span className="font-bold">{recipient}</span>
              <br />
              <span className="text-sm opacity-70">
                Account ending ****{account.slice(-4)}
              </span>
            </p>
          </div>

          <Button onClick={() => setStep(3)} className="w-full">
            Send Money
          </Button>

          <Button
            variant="secondary"
            onClick={() => setStep(1)}
            className="w-full"
          >
            Go Back
          </Button>
        </section>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <section className="text-center space-y-6 py-8" role="alert">
          <div className="text-7xl" aria-hidden="true">
            ✅
          </div>

          <h1
            id="step-heading-3"
            tabIndex="-1"
            className="text-3xl font-bold text-green-600 focus:outline-none"
          >
            Transfer Successful!
          </h1>

          <p className="text-lg">
            ${amount} sent to <strong>{recipient}</strong>
          </p>

          <Button
            className="w-full"
            onClick={() => (window.location.href = "/dashboard")}
          >
            Return to Dashboard
          </Button>
        </section>
      )}
    </main>
  );
}
