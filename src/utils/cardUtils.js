
export const detectCardType = (number) => {
  const digits = number.replace(/\D/g, "");

  if (/^4/.test(digits)) return "Visa";

  if (/^(5[1-5]|2[2-7])/.test(digits)) {
    return "Mastercard";
  }

  if (/^3[47]/.test(digits)) return "Amex";

  return "Unknown";
};

export const formatCardNumber = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
};

export const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);

  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }

  return digits;
};

export const maskCardNumber = (number) => {
  const digits = number.replace(/\D/g, "");

  if (!testCards.some((card) => card.number === digits)) {
    return "•••• •••• •••• ••••";
  }
  const masked = "•".repeat(digits.length - 4) + digits.slice(-4);
  return masked.match(/.{1,4}/g).join(" ");
};

export const testCards = [
  { brand: "Visa", number: "4242424242424242", cvv: "123" },
  { brand: "Mastercard", number: "5555555555554444", cvv: "123" },
  { brand: "Amex", number: "378282246310005", cvv: "1234" },
];
