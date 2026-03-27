import { createQueryKeys } from "@lukemorales/query-key-factory";
import {
  UseMutationOptions,
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import { AxiosError } from "axios";

import api from "../lib/api";
import { Payment } from "../types/payment.type";
// ─── QUERY KEYS ───────────────────────────────────────────────────────────────

export const paymentKeys = createQueryKeys("paymentService", {
  all: null,
  detail: (id: number) => [{ id }],
  byReservation: (reservationId: number) => [{ reservationId }],
});

// ─── GET ALL PAYMENTS ─────────────────────────────────────────────────────────

export const usePayments = (config: { enabled?: boolean } = {}) => {
  return useQuery({
    queryKey: paymentKeys.all.queryKey,
    queryFn: (): Promise<Payment[]> => api.get("/payments"),
    enabled: config.enabled ?? true,
  });
};

// ─── GET PAYMENT BY ID ────────────────────────────────────────────────────────

export const usePayment = (id: number, config: { enabled?: boolean } = {}) => {
  return useQuery({
    queryKey: paymentKeys.detail(id).queryKey,
    queryFn: (): Promise<Payment> => api.get(`/payments/${id}`),
    enabled: !!id && (config.enabled ?? true),
  });
};

// ─── GET PAYMENTS BY RESERVATION ─────────────────────────────────────────────

export const usePaymentsByReservation = (
  reservationId: number,
  config: { enabled?: boolean } = {},
) => {
  return useQuery({
    queryKey: paymentKeys.byReservation(reservationId).queryKey,
    queryFn: (): Promise<Payment[]> =>
      api.get(`/payments/reservation/${reservationId}`),
    enabled: !!reservationId && (config.enabled ?? true),
  });
};

// ─── INITIATE PAYMENT ─────────────────────────────────────────────────────────

export const useInitiatePayment = (
  config: UseMutationOptions<
    { paymentUrl: string; paymentRef: string },
    AxiosError,
    { reservationId: number }
  > = {},
) => {
  return useMutation({
    mutationFn: (dto): Promise<{ paymentUrl: string; paymentRef: string }> =>
      api.post("/payments/initiate", dto),
    ...config,
  });
};
