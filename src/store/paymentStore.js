
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const usePaymentStore = create(
  persist(
    (set) => ({
      paymentStatus: "Idle",
      currentTransaction: null,
      transactions: [],
      attempt: 0,
      resultMessage: "",

      setStatus: (status) =>
        set({ paymentStatus: status }),

      setAttempt: (attempt) =>
        set({ attempt }),

      setResultMessage: (message) =>
        set({ resultMessage: message }),

      setCurrentTransaction: (transaction) =>
        set({ currentTransaction: transaction }),

      addOrUpdateTransaction: (transaction) =>
        set((state) => {
          const exists = state.transactions.some(
            (item) => item.id === transaction.id
          );

          return {
            transactions: exists
              ? state.transactions.map((item) =>
                  item.id === transaction.id
                    ? transaction
                    : item
                )
              : [transaction, ...state.transactions],
          };
        }),

      resetPayment: () =>
        set({
          paymentStatus: "Idle",
          currentTransaction: null,
          attempt: 0,
          resultMessage: "",
        }),
    }),
    {
      name: "payment-gateway-storage",
      partialize: (state) => ({
        transactions: state.transactions,
      }),
    }
  )
);
