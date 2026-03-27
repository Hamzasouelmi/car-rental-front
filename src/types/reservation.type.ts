import { Vehicle } from "./vehicle.type";

export type ReservationStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type Reservation = {
  id: number;
  vehicleId: number;
  vehicle: Vehicle;
  startDate: string;
  endDate: string;
  totalPriceTND: number;
  totalPriceUSD: number;
  totalPriceEUR: number;
  status: ReservationStatus;
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CreateReservationDto = {
  vehicleId: number;
  startDate: string;
  endDate: string;
  guestFirstName: string;
  guestLastName: string;
  guestEmail: string;
  guestPhone: string;
  notes?: string;
};
