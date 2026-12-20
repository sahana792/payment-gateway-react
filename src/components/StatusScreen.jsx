
import { useEffect, useRef } from "react";
import { formatCurrency } from "../utils/formatters";

const StatusScreen = ({
  status,
  message,
  transaction,
  attempt,
  onRetry,
  onCancelPayment,
  onNewPayment,
}) => {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [status]);

  if (status === "Idle") return null;

  const config = {
    Processing: {
      icon: "⏳",
      title: "Processing Payment",
      description:
        "Please wait while we securely process your payment.",
    },

    Success: {
      icon: "✓",
      title: "Payment Successful!",
      description:
        "Your payment has been completed successfully.",
    },

    Failed: {
      icon: "✕",
      title: "Payment Failed",
      description: message,
    },

    Timeout: {
      icon: "⌛",
      title: "Request Timed Out",
      description: message,
    },

    Cancelled: {
      icon: "✕",
      title: "Payment Cancelled",
      description: message,
    },
  };

  const current = config[status] || {
    icon: "!",
    title: "Payment Status",
    description: "Unable to determine payment status.",
  };

  const canRetry =
    ["Failed", "Timeout"].includes(status) &&
    attempt < 3;

  return (
    <div className="status-overlay">
      <div
        className={`status-card ${status.toLowerCase()}`}
        role="status"
        aria-live="polite"
      >
        <div className="status-icon">
          {current.icon}
        </div>

        <h2 ref={headingRef} tabIndex="-1">
          {current.title}
        </h2>

        <p>{current.description}</p>

        <div className="transaction-summary">
          <div>
            <span>Transaction ID</span>
            <strong>{transaction?.id || "N/A"}</strong>
          </div>

          <div>
            <span>Amount</span>
            <strong>
              {formatCurrency(
                transaction?.amount || 0,
                transaction?.currency || "INR"
              )}
            </strong>
          </div>

          <div>
            <span>Attempt</span>
            <strong>{attempt} of 3</strong>
          </div>
        </div>

        {status === "Processing" && (
          <div
            className="loader"
            aria-label="Loading"
          />
        )}

        {status === "Processing" && (
          <button
            className="secondary-button"
            onClick={onCancelPayment}
          >
            Cancel Payment
          </button>
        )}

        {canRetry && (
          <button
            className="pay-button"
            onClick={onRetry}
          >
            Retry Payment ({attempt}/3)
          </button>
        )}

        {["Failed", "Timeout"].includes(status) &&
          !canRetry && (
            <p className="final-failure">
              Maximum attempts reached. This transaction
              cannot be retried.
            </p>
          )}

        {status !== "Processing" && (
          <button
            className="secondary-button"
            onClick={onNewPayment}
          >
            Start New Payment
          </button>
        )}
      </div>
    </div>
  );
};

export default StatusScreen;
