import React, { useState, useEffect } from 'react';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';

export default function SessionGuard() {
  const [showAlert, setShowAlert] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minute warning

  useEffect(() => {
    // Logic: Trigger warning after 13 minutes of inactivity (for a 15-min session)
    const warningTimer = setTimeout(() => setShowAlert(true), 1000 * 5); // Shortened for demo

    return () => clearTimeout(warningTimer);
  }, []);

  const extendSession = () => {
    setShowAlert(false);
    // Logic to refresh API token would go here
  };

  return (
    <Modal 
      isOpen={showAlert} 
      onClose={() => setShowAlert(false)} 
      title="Security Timeout Warning"
    >
      <div className="space-y-4">
        <p className="text-lg text-gray-700">
          For your security, your session will end in <span className="font-bold">2 minutes</span> due to inactivity.
        </p>
        <div className="flex flex-col gap-3">
          <Button onClick={extendSession} variant="primary">
            Yes, Keep Me Logged In
          </Button>
          <Button onClick={() => window.location.href = '/logout'} variant="secondary">
            No, Log Me Out
          </Button>
        </div>
      </div>
    </Modal>
  );
}