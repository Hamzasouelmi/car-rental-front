import { createQueryKeys } from "@lukemorales/query-key-factory";
import {
  UseMutationOptions,
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import { AxiosError } from "axios";

import { CreateReservationDto, Reservation } from "../types/reservation.type";
import api from "../lib/api";

// ─── QUERY KEYS ───────────────────────────────────────────────────────────────

export const reservationKeys = createQueryKeys("reservationService", {
  all: null,
  detail: (id: number) => [{ id }],
});

// ─── GET ALL RESERVATIONS ─────────────────────────────────────────────────────

export const useReservations = (config: { enabled?: boolean } = {}) => {
  return useQuery({
    queryKey: reservationKeys.all.queryKey,
    queryFn: (): Promise<Reservation[]> => api.get("/reservations"),
    enabled: config.enabled ?? true,
  });
};

// ─── GET RESERVATION BY ID ────────────────────────────────────────────────────

export const useReservation = (
  id: number,
  config: { enabled?: boolean } = {},
) => {
  return useQuery({
    queryKey: reservationKeys.detail(id).queryKey,
    queryFn: (): Promise<Reservation> => api.get(`/reservations/${id}`),
    enabled: !!id && (config.enabled ?? true),
  });
};

// ─── CREATE RESERVATION ───────────────────────────────────────────────────────

export const useCreateReservation = (
  config: UseMutationOptions<
    Reservation,
    AxiosError,
    CreateReservationDto
  > = {},
) => {
  return useMutation({
    mutationFn: (dto: CreateReservationDto): Promise<Reservation> =>
      api.post("/reservations", dto),
    ...config,
  });
};

// ─── UPDATE RESERVATION STATUS ────────────────────────────────────────────────

export const useUpdateReservationStatus = (
  config: UseMutationOptions<
    Reservation,
    AxiosError,
    { id: number; status: string }
  > = {},
) => {
  return useMutation({
    mutationFn: ({ id, status }): Promise<Reservation> =>
      api.patch(`/reservations/${id}/status`, { status }),
    ...config,
  });
};

// ─── CHECK AVAILABILITY ───────────────────────────────────────────────────────

export const useCheckAvailability = (
  vehicleId: number,
  startDate: string,
  endDate: string,
  config: { enabled?: boolean } = {},
) => {
  return useQuery({
    queryKey: ["checkAvailability", vehicleId, startDate, endDate],
    queryFn: (): Promise<{ isAvailable: boolean }> =>
      api.get(
        `/reservations/check-availability?vehicleId=${vehicleId}&startDate=${startDate}&endDate=${endDate}`,
      ),
    enabled:
      !!vehicleId && !!startDate && !!endDate && (config.enabled ?? true),
  });
};
