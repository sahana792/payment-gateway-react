
import { detectCardType, maskCardNumber } from "../utils/cardUtils";

const CardPreview = ({ formData }) => {
  const cardType = detectCardType(formData.cardNumber);

  return (
    <div className="credit-card">
      <div className="card-top">
        <span>DEMO CARD</span>
        <span className="card-chip">▦</span>
      </div>

      <div className="card-number">
        {maskCardNumber(formData.cardNumber)}
      </div>

      <div className="card-bottom">
        <div>
          <small>CARDHOLDER</small>
          <p>{formData.name || "YOUR NAME"}</p>
        </div>

        <div>
          <small>EXPIRES</small>
          <p>{formData.expiry || "MM/YY"}</p>
        </div>
      </div>

      <div className="card-brand">
        {cardType === "Unknown" ? "CARD" : cardType.toUpperCase()}
      </div>
    </div>
  );
};

export default CardPreview;
