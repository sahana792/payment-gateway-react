
import { useMemo, useState } from "react";
import CardInput from "./CardInput";
import CardPreview from "./CardPreview";
import {
  validateName,
  validateCardNumber,
  validateExpiry,
  validateCVV,
  validateAmount,
} from "../utils/validators";
import { detectCardType, formatCardNumber, testCards } from "../utils/cardUtils";
import { formatCurrency } from "../utils/formatters";

const initialForm = {
  name: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  amount: "",
  currency: "INR",
};

const reviewerMode = import.meta.env.MODE === "reviewer";

const PaymentForm = ({ onPay, disabled }) => {
  const [formData, setFormData] = useState(initialForm);

  const [touched, setTouched] = useState({});

  const cardType = detectCardType(formData.cardNumber);
  const selectedTestCard = testCards.find(
    ({ number }) => formatCardNumber(number) === formData.cardNumber
  );

  const errors = useMemo(
    () => ({
      name: validateName(formData.name),
      cardNumber: validateCardNumber(formData.cardNumber),
      expiry: validateExpiry(formData.expiry),
      cvv: validateCVV(formData.cvv, cardType),
      amount: validateAmount(formData.amount),
    }),
    [formData, cardType]
  );

  const isValid = Object.values(errors).every(
    (error) => error === ""
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isValid || disabled) return;

    onPay({
      amount: Number(formData.amount),
      currency: formData.currency,
      cardLast4: formData.cardNumber.replace(/\D/g, "").slice(-4),
    });
  };

  const handleTestCard = (event) => {
    const card = testCards.find(({ brand }) => brand === event.target.value);
    if (!card) return;

    const expiryYear = String(new Date().getFullYear() + 3).slice(-2);
    setFormData((previous) => ({
      ...previous,
      name: "Alex Morgan",
      cardNumber: formatCardNumber(card.number),
      expiry: `12/${expiryYear}`,
      cvv: card.cvv,
    }));
  };

  return (
    <div className="checkout-layout">
      <div className="payment-panel">
        <div className="section-heading">
          <h2>Payment Details</h2>
          <p>Load a sample card to try a simulated payment.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate autoComplete="off">
          <div className="form-group">
            <label htmlFor="testCard">Load a test card</label>
            <select id="testCard" value={reviewerMode ? selectedTestCard?.brand ?? "" : ""}
              onChange={handleTestCard}>
              <option value="" disabled>Choose a sample card</option>
              {testCards.map(({ brand, number }) => (
                <option key={brand} value={brand}>
                  {brand} ending in {number.slice(-4)}
                </option>
              ))}
            </select>
          </div>
          {!reviewerMode && (
            <>
              <div className="form-group">
                <label htmlFor="name">Cardholder Name</label>

                <input
                  id="name"
                  placeholder="Enter cardholder name"
                  autoComplete="off"
                  value={formData.name}
                  aria-invalid={Boolean(touched.name && errors.name)}
                  aria-describedby="name-error"
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, name: true }))
                  }
                />

                <small id="name-error" className="error">
                  {touched.name && errors.name}
                </small>
              </div>

              <CardInput
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                touched={touched}
                setTouched={setTouched}
              />
            </>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="amount">Amount</label>

              <input
                id="amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="1000"
                value={formData.amount}
                aria-invalid={Boolean(touched.amount && errors.amount)}
                aria-describedby="amount-error"
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    amount: e.target.value,
                  }))
                }
                onBlur={() =>
                  setTouched((prev) => ({
                    ...prev,
                    amount: true,
                  }))
                }
              />

              <small id="amount-error" className="error">
                {touched.amount && errors.amount}
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="currency">Currency</label>

              <select
                id="currency"
                value={formData.currency}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    currency: e.target.value,
                  }))
                }
              >
                <option value="INR">INR - ₹</option>
                <option value="USD">USD - $</option>
              </select>
            </div>
          </div>

          <div className="total-box">
            <span>Total Payment</span>
            <strong>
              {formatCurrency(
                formData.amount || 0,
                formData.currency
              )}
            </strong>
          </div>

          <button
            className="pay-button"
            type="submit"
            disabled={!isValid || disabled}
          >
            {disabled ? "Processing..." : "Run simulated payment"}
          </button>

          <p className="security-note">
            Demo payment gateway · No real money will be charged.
          </p>
        </form>
      </div>

      <div className="preview-panel">
        <h3>Card Preview</h3>
        <CardPreview formData={formData} />
        <p className="preview-note">
          Your card preview updates automatically.
        </p>
      </div>
    </div>
  );
};

export default PaymentForm;
