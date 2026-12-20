
const failureReasons = [
  "Insufficient funds",
  "Card declined by issuing bank",
  "Transaction limit exceeded",
  "Payment authorization failed",
];

export const mockGateway = (payload, signal) => {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      const error = new Error("Request aborted");
      error.name = "AbortError";
      reject(error);
      return;
    }

    const random = Math.random();

    let outcome;
    let delay;

    if (random < 0.60) {
      outcome = "success";
      delay = 2000;
    } else if (random < 0.85) {
      outcome = "failed";
      delay = 2000;
    } else {
      outcome = "timeout";
      delay = 8000;
    }

    let timer;

    const cleanup = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", handleAbort);
    };

    const handleAbort = () => {
      cleanup();

      const error = new Error("Request aborted");
      error.name = "AbortError";
      reject(error);
    };

    timer = setTimeout(() => {
      cleanup();

      if (outcome === "success") {
        resolve({
          status: "success",
          message: "Payment completed successfully",
          transactionId: payload.transactionId,
        });
      } else if (outcome === "failed") {
        resolve({
          status: "failed",
          reason:
            failureReasons[
              Math.floor(Math.random() * failureReasons.length)
            ],
          transactionId: payload.transactionId,
        });
      }

      // Timeout is handled by the payment hook.
    }, delay);

    signal.addEventListener("abort", handleAbort, {
      once: true,
    });
  });
};
