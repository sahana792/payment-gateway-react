import { useRef } from "react";
import { usePaymentStore } from "../store/paymentStore";
import { mockGateway } from "../services/mockGateway";

export const MAX_ATTEMPTS = 3;
const TIMEOUT_MS = 6000;

// Rejects with an AbortError as soon as the signal aborts,
// even if the gateway itself ignores the signal.
const withAbort = (promise, signal) =>
  new Promise((resolve, reject) => {
    const onAbort = () => {
      const err = new Error("Aborted");
      err.name = "AbortError";
      reject(err);
    };

    if (signal.aborted) return onAbort();
    signal.addEventListener("abort", onAbort, { once: true });

    promise.then(
      (value) => {
        signal.removeEventListener("abort", onAbort);
        resolve(value);
      },
      (error) => {
        signal.removeEventListener("abort", onAbort);
        reject(error);
      }
    );
  });

export const usePayment = () => {
  const controllerRef = useRef(null);
  const busyRef = useRef(false);

  const {
    paymentStatus,
    currentTransaction,
    transactions,
    attempt,
    resultMessage,
    setStatus,
    setAttempt,
    setResultMessage,
    setCurrentTransaction,
    addOrUpdateTransaction,
    resetPayment,
  } = usePaymentStore();

  const executePayment = async (payload, isRetry = false) => {
    if (busyRef.current) return;

    if (isRetry && (!currentTransaction || attempt >= MAX_ATTEMPTS)) return;

    busyRef.current = true;

    const nextAttempt = isRetry ? attempt + 1 : 1;

    const transaction = isRetry
      ? currentTransaction
      : {
          id: crypto.randomUUID(),
          amount: Number(payload.amount),
          currency: payload.currency,
          status: "Processing",
          timestamp: new Date().toISOString(),
          cardLast4: payload.cardNumber.replace(/\D/g, "").slice(-4),
          attempts: 0,
          reason: "",
        };

    const updatedTransaction = {
      ...transaction,
      status: "Processing",
      attempts: nextAttempt,
      reason: "",
    };

    // Keep the current transaction in sync with the attempt number
    setCurrentTransaction(updatedTransaction);
    setAttempt(nextAttempt);
    setStatus("Processing");
    setResultMessage("");

    addOrUpdateTransaction(updatedTransaction);

    const controller = new AbortController();
    controllerRef.current = controller;

    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, TIMEOUT_MS);

    try {
      const response = await withAbort(
        mockGateway(
          {
            ...payload,
            transactionId: transaction.id,
          },
          controller.signal
        ),
        controller.signal
      );

      clearTimeout(timeout);

      if (response.status === "success") {
        const successTransaction = {
          ...updatedTransaction,
          status: "Success",
          timestamp: new Date().toISOString(),
          reason: "",
        };

        setCurrentTransaction(successTransaction);
        setStatus("Success");
        setResultMessage(response.message);
        addOrUpdateTransaction(successTransaction);
      } else {
        const failedTransaction = {
          ...updatedTransaction,
          status: "Failed",
          timestamp: new Date().toISOString(),
          reason: response.reason,
        };

        setCurrentTransaction(failedTransaction);
        setStatus("Failed");
        setResultMessage(response.reason);
        addOrUpdateTransaction(failedTransaction);
      }
    } catch (error) {
      clearTimeout(timeout);

      if (error.name === "AbortError") {
        const status = timedOut ? "Timeout" : "Cancelled";
        const message = timedOut
          ? "The payment request took too long. Please try again."
          : "You cancelled the payment.";
        const abortedTransaction = {
          ...updatedTransaction,
          status,
          timestamp: new Date().toISOString(),
          reason: message,
        };

        setCurrentTransaction(abortedTransaction);
        setStatus(status);
        setResultMessage(message);
        addOrUpdateTransaction(abortedTransaction);
      } else {
        const errorTransaction = {
          ...updatedTransaction,
          status: "Failed",
          timestamp: new Date().toISOString(),
          reason: "Network error",
        };

        setCurrentTransaction(errorTransaction);
        setStatus("Failed");
        setResultMessage(
          "A network error occurred. Please check your connection."
        );
        addOrUpdateTransaction(errorTransaction);
      }
    } finally {
      clearTimeout(timeout);
      controllerRef.current = null;
      busyRef.current = false;
    }
  };

  const startPayment = (payload) => {
    if (paymentStatus === "Processing") return;
    resetPayment();
    executePayment(payload, false);
  };

  const retryPayment = (payload) => {
    if (attempt >= MAX_ATTEMPTS) return;
    if (!["Failed", "Timeout"].includes(paymentStatus)) return;

    executePayment(payload, true);
  };

  const cancelPayment = () => {
    controllerRef.current?.abort();
  };

  return {
    paymentStatus,
    currentTransaction,
    transactions,
    attempt,
    resultMessage,
    startPayment,
    retryPayment,
    cancelPayment,
    resetPayment,
  };
};