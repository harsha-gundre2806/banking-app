import React, { useState, useRef, useEffect } from 'react';
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import useAriaAnnounce from '../hooks/useAriaAnnounce';
import useKeyboardFocus from '../hooks/useKeyboardFocus';

export default function TransferMoney() {
  const [step, setStep] = useState(1);
  const { announce, AnnouncementRegion } = useAriaAnnounce();
  const { moveFocus } = useKeyboardFocus();
  
  // Ref to the headings to manage focus order
  const headingRef = useRef(null);

  // Automatically move focus to the heading whenever the step changes
  useEffect(() => {
    moveFocus(`step-heading-${step}`);
    
    // Announce the step change for screen readers
    if (step === 2) announce("Step 2 of 3: Please review your transaction details.");
    if (step === 3) announce("Transaction successful. Money has been sent.");
  }, [step, moveFocus, announce]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-2xl rounded-2xl border-4 border-gray-100">
      {/* Required for dynamic screen reader updates */}
      <AnnouncementRegion />

      {/* Progress Bar with aria-valuenow for accessibility */}
      <div 
        className="mb-8 h-3 bg-gray-200 rounded-full overflow-hidden"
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

      {step === 1 && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <h1 id="step-heading-1" tabIndex="-1" className="text-2xl font-bold focus:outline-none">
            Who are you paying?
          </h1>
          
          <Input 
            id="acc-name" 
            label="Recipient Name" 
            placeholder="e.g. John Doe" 
            required 
          />
          
          <Input 
            id="acc-num" 
            label="Account Number" 
            instruction="Must be 10 digits" 
            pattern="\d{10}" 
            required 
          />
          
          <Input 
            id="amount" 
            label="Amount (USD)" 
            type="number" 
            min="1" 
            required 
          />

          <Button type="submit" className="w-full">
            Review Details
          </Button>
        </form>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <h1 id="step-heading-2" tabIndex="-1" className="text-2xl font-bold text-amber-700 focus:outline-none">
            Confirm Transfer
          </h1>
          
          <div 
            className="p-4 bg-amber-50 rounded-lg border-2 border-amber-200"
            role="region"
            aria-label="Transaction Summary"
          >
            <p className="text-sm text-gray-600">You are sending</p>
            <p className="text-4xl font-black text-gray-900">$500.00</p>
            <p className="mt-3 text-md border-t pt-2 border-amber-200">
              To: <span className="font-bold">John Doe</span>
              <br />
              <span className="text-sm text-gray-500">Account: ****6789</span>
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Button onClick={() => setStep(3)} variant="primary" ariaLabel="Confirm and Send Money Now">
              Yes, Send Now
            </Button>
            <Button onClick={() => setStep(1)} variant="secondary" ariaLabel="Go back to edit details">
              Go Back & Edit
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="text-center space-y-6 py-8" role="alert">
          <div className="text-7xl" aria-hidden="true">✅</div>
          <h1 id="step-heading-3" tabIndex="-1" className="text-3xl font-bold text-green-800 focus:outline-none">
            Transfer Successful!
          </h1>
          <p className="text-lg text-gray-600">
            Receipt <span className="font-mono font-bold">#88291-XA</span> has been saved.
          </p>
          <Button onClick={() => window.location.href='/dashboard'} variant="primary" className="w-full">
            Return to Dashboard
          </Button>
        </div>
      )}
    </div>
  );
}