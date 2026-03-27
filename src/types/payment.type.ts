import { Reservation } from "./reservation.type";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export type Payment = {
  id: number;
  reservationId: number;
  reservation: Reservation;
  amountTND: number;
  status: PaymentStatus;
  paymentRef: string | null;
  paymentUrl: string | null;
  paidAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type InitiatePaymentDto = {
  reservationId: number;
};

export type InitiatePaymentResponse = {
  paymentUrl: string;
  paymentRef: string;
};
