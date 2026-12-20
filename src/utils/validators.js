
import { detectCardType, testCards } from "./cardUtils";

export const validateName = (name) => {
  if (!name.trim()) return "Cardholder name is required";

  if (name.trim().length < 3) {
    return "Name must contain at least 3 characters";
  }

  if (!/^[a-zA-Z ]+$/.test(name.trim())) {
    return "Only letters and spaces are allowed";
  }

  return "";
};

export const validateCardNumber = (number) => {
  const digits = number.replace(/\D/g, "");
  const type = detectCardType(digits);

  if (!digits) return "Card number is required";

  const expectedLength = type === "Amex" ? 15 : 16;

  if (type === "Unknown") return "Unsupported card type";

  if (digits.length !== expectedLength) {
    return `Enter a valid ${type} card number`;
  }

  // Luhn checksum
  let sum = 0;
  let doubleDigit = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);

    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    doubleDigit = !doubleDigit;
  }

  if (sum % 10 !== 0) return "Invalid card number";
  if (!testCards.some((card) => card.number === digits)) {
    return "Choose a sample test card above.";
  }
  return "";
};

export const validateExpiry = (expiry) => {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
    return "Enter expiry in MM/YY format";
  }

  const [month, year] = expiry.split("/").map(Number);

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear() % 100;

  if (
    year < currentYear ||
    (year === currentYear && month < currentMonth)
  ) {
    return "Card has expired";
  }

  return "";
};

export const validateCVV = (cvv, cardType) => {
  if (!cvv) return "CVV is required";

  const expectedLength = cardType === "Amex" ? 4 : 3;

  if (!new RegExp(`^\\d{${expectedLength}}$`).test(cvv)) {
    return `CVV must contain ${expectedLength} digits`;
  }

  return "";
};

export const validateAmount = (amount) => {
  if (!amount || Number(amount) <= 0) {
    return "Enter a valid amount greater than zero";
  }

  if (!Number.isFinite(Number(amount))) {
    return "Enter a valid amount";
  }

  return "";
};
