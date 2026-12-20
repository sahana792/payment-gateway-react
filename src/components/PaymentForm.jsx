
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
import { detectCardType } from "../utils/cardUtils";
import { formatCurrency } from "../utils/formatters";

const initialForm = {
  name: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  amount: "",
  currency: "INR",
};

const PaymentForm = ({ onPay, disabled }) => {
  const [formData, setFormData] = useState(initialForm);

  const [touched, setTouched] = useState({});

  const cardType = detectCardType(formData.cardNumber);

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
      ...formData,
      amount: Number(formData.amount),
    });
  };

  return (
    <div className="checkout-layout">
      <div className="payment-panel">
        <div className="section-heading">
          <h2>Payment Details</h2>
          <p>Enter your card details to complete payment.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Cardholder Name</label>

            <input
              id="name"
              placeholder="Enter cardholder name"
              autoComplete="cc-name"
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
            {disabled ? "Processing..." : "Pay Securely"}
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
