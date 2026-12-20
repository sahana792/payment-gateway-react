
import { formatCurrency, formatDate } from "../utils/formatters";

const TransactionHistory = ({
  transactions,
  onSelect,
}) => {
  if (!transactions.length) {
    return (
      <div className="history-panel">
        <h2>Transaction History</h2>
        <p className="empty-history">
          No transactions yet. Your payments will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="history-panel">
      <div className="section-heading">
        <h2>Transaction History</h2>
        <p>Your previous payment activities.</p>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Timestamp</th>
              <th>Details</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td title={transaction.id}>
                  {transaction.id.slice(0, 12)}...
                </td>

                <td>
                  {formatCurrency(
                    transaction.amount,
                    transaction.currency
                  )}
                </td>

                <td>
                  <span
                    className={`status-badge ${transaction.status.toLowerCase()}`}
                  >
                    {transaction.status}
                  </span>
                </td>

                <td>{formatDate(transaction.timestamp)}</td>

                <td>
                  <button
                    className="view-button"
                    onClick={() => onSelect(transaction)}
                    aria-label={`View transaction ${transaction.id}`}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionHistory;
