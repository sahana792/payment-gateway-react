
import { formatCurrency, formatDate } from "../utils/formatters";

const TransactionDetails = ({ transaction, onClose }) => {
  if (!transaction) return null;

  return (
    <div className="details-overlay">
      <div
        className="details-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="details-heading"
      >
        <button
          className="close-button"
          onClick={onClose}
          aria-label="Close transaction details"
        >
          ×
        </button>

        <h2 id="details-heading">Transaction Details</h2>

        <div className="details-list">
          <p>
            <span>Transaction ID</span>
            <strong>{transaction.id}</strong>
          </p>

          <p>
            <span>Amount</span>
            <strong>
              {formatCurrency(transaction.amount, transaction.currency)}
            </strong>
          </p>

          <p>
            <span>Status</span>
            <strong>{transaction.status}</strong>
          </p>

          <p>
            <span>Card ending</span>
            <strong>•••• {transaction.cardLast4}</strong>
          </p>

          <p>
            <span>Attempts</span>
            <strong>{transaction.attempts} of 3</strong>
          </p>

          <p>
            <span>Date</span>
            <strong>{formatDate(transaction.timestamp)}</strong>
          </p>

          {transaction.reason && (
            <p>
              <span>Reason</span>
              <strong>{transaction.reason}</strong>
            </p>
          )}
        </div>

        <button className="pay-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default TransactionDetails;
