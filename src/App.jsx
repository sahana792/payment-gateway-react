
import { useState } from "react";

import PaymentForm from "./components/PaymentForm";
import StatusScreen from "./components/StatusScreen";
import TransactionHistory from "./components/TransactionHistory";
import TransactionDetails from "./components/TransactionDetails";

import { usePayment } from "./hooks/usePayment";

function App() {
  const {
    paymentStatus,
    currentTransaction,
    transactions,
    attempt,
    resultMessage,
    startPayment,
    retryPayment,
    cancelPayment,
    resetPayment,
  } = usePayment();

  const [selectedTransaction, setSelectedTransaction] =
    useState(null);

  // Keep payment details temporarily in memory for retry.
  // These details are not saved in localStorage.
  const [paymentPayload, setPaymentPayload] = useState(null);

  const isProcessing = paymentStatus === "Processing";

  // Start a new payment.
  const handleStartPayment = (payload) => {
    if (isProcessing) return;

    setPaymentPayload(payload);
    startPayment(payload);
  };

  // Retry the same transaction using its original payload.
  const handleRetry = () => {
    if (!paymentPayload || !currentTransaction) return;
    if (isProcessing) return;

    retryPayment(paymentPayload);
  };

  // Cancel the currently processing payment.
  const handleCancelPayment = () => {
    if (!isProcessing) return;

    cancelPayment();
  };

  // Start a completely new payment.
  const handleNewPayment = () => {
    if (isProcessing) return;

    setPaymentPayload(null);
    resetPayment();
  };

  return (
    <main className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon">P</div>

          <div>
            <h1>PayFlow</h1>
            <p>Secure Payment Gateway</p>
          </div>
        </div>

        <div className="demo-label">
          <span className="live-dot"></span>
          Demo Environment
        </div>
      </header>

      {/* Hero section */}
      <section className="hero-section">
        <p className="eyebrow">
          SIMPLE. FAST. SECURE.
        </p>

        <h2>Complete Your Payment</h2>

        <p>
          Enter your payment details and experience our
          simulated payment gateway.
        </p>
      </section>

      {/* Payment form */}
      {paymentStatus === "Idle" && (
        <PaymentForm
          onPay={handleStartPayment}
          disabled={isProcessing}
        />
      )}

      {/* Payment status */}
      {paymentStatus !== "Idle" && (
        <StatusScreen
          status={paymentStatus}
          message={resultMessage}
          transaction={currentTransaction}
          attempt={attempt}
          onRetry={handleRetry}
          onCancelPayment={handleCancelPayment}
          onNewPayment={handleNewPayment}
        />
      )}

      {/* Transaction history */}
      <TransactionHistory
        transactions={transactions}
        onSelect={setSelectedTransaction}
      />

      {/* Transaction details */}
      <TransactionDetails
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />

      {/* Footer */}
      <footer>
        <p>
          PayFlow © 2026 · Frontend Payment Gateway Demo
        </p>

        <p>
          No actual financial transactions are performed.
        </p>
      </footer>
    </main>
  );
}

export default App;
