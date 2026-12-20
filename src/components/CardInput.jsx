
import {
  detectCardType,
  formatCardNumber,
  formatExpiry,
} from "../utils/cardUtils";

const CardInput = ({
  formData,
  setFormData,
  errors,
  touched,
  setTouched,
}) => {
  const cardType = detectCardType(formData.cardNumber);

  const update = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const showError = (field) =>
    touched[field] && errors[field];

  return (
    <>
      <div className="form-group">
        <label htmlFor="cardNumber">Card Number</label>

        <div className="input-with-badge">
          <input
            id="cardNumber"
            value={formData.cardNumber}
            placeholder="4242 4242 4242 4242"
            inputMode="numeric"
            autoComplete="cc-number"
            maxLength={19}
            aria-invalid={Boolean(showError("cardNumber"))}
            aria-describedby="cardNumber-error"
            onChange={(e) =>
              update("cardNumber", formatCardNumber(e.target.value))
            }
            onBlur={() =>
              setTouched((prev) => ({
                ...prev,
                cardNumber: true,
              }))
            }
          />

          {cardType !== "Unknown" && (
            <span className="card-badge">{cardType}</span>
          )}
        </div>

        <small id="cardNumber-error" className="error">
          {showError("cardNumber")}
        </small>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="expiry">Expiry Date</label>

          <input
            id="expiry"
            value={formData.expiry}
            placeholder="MM/YY"
            inputMode="numeric"
            autoComplete="cc-exp"
            maxLength={5}
            aria-invalid={Boolean(showError("expiry"))}
            aria-describedby="expiry-error"
            onChange={(e) =>
              update("expiry", formatExpiry(e.target.value))
            }
            onBlur={() =>
              setTouched((prev) => ({
                ...prev,
                expiry: true,
              }))
            }
          />

          <small id="expiry-error" className="error">
            {showError("expiry")}
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="cvv">
            CVV ({cardType === "Amex" ? "4" : "3"} digits)
          </label>

          <input
            id="cvv"
            type="password"
            value={formData.cvv}
            placeholder="•••"
            inputMode="numeric"
            autoComplete="cc-csc"
            maxLength={cardType === "Amex" ? 4 : 3}
            aria-invalid={Boolean(showError("cvv"))}
            aria-describedby="cvv-error"
            onChange={(e) =>
              update(
                "cvv",
                e.target.value.replace(/\D/g, "").slice(
                  0,
                  cardType === "Amex" ? 4 : 3
                )
              )
            }
            onBlur={() =>
              setTouched((prev) => ({
                ...prev,
                cvv: true,
              }))
            }
          />

          <small id="cvv-error" className="error">
            {showError("cvv")}
          </small>
        </div>
      </div>
    </>
  );
};

export default CardInput;
