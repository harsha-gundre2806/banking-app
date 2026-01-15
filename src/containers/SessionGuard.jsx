import { useEffect, useState } from "react";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";

export default function SessionGuard() {
  const WARNING_TIME = 120;
  const [showAlert, setShowAlert] = useState(false);
  const [timeLeft, setTimeLeft] = useState(WARNING_TIME);

  useEffect(() => {
    const warningTimer = setTimeout(() => {
      setShowAlert(true);
    }, 1000 * 10); // demo delay

    return () => clearTimeout(warningTimer);
  }, []);

  useEffect(() => {
    if (!showAlert) return;

    const countdown = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.location.href = "/logout";
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [showAlert]);

  const extendSession = () => {
    setShowAlert(false);
    setTimeLeft(WARNING_TIME);
  };

  return (
    <Modal open={showAlert} onClose={() => {}} title="Security Timeout Warning">
      <div className="space-y-5">
        <p className="text-lg text-gray-700">
          Your session will end in{" "}
          <span className="font-bold text-red-600">
            {timeLeft} seconds
          </span>{" "}
          due to inactivity.
        </p>

        <div className="flex flex-col gap-3">
          <Button onClick={extendSession} variant="primary">
            Keep Me Logged In
          </Button>

          <Button
            onClick={() => (window.location.href = "/logout")}
            variant="secondary"
          >
            Log Me Out
          </Button>
        </div>
      </div>
    </Modal>
  );
}
