import {
  createQueryKeys,
  inferQueryKeys,
} from "@lukemorales/query-key-factory";
import {
  UseMutationOptions,
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Vehicle, CreateVehicleDto } from "../types/vehicle.type";
import api from "../lib/api";

// ─── QUERY KEYS ───────────────────────────────────────────────────────────────

export const vehicleKeys = createQueryKeys("vehicleService", {
  all: null,
  detail: (id: number) => [{ id }],
  availability: (vehicleId: number, startDate: string, endDate: string) => [
    { vehicleId, startDate, endDate },
  ],
  calculatePrice: (vehicleId: number, startDate: string, endDate: string) => [
    { vehicleId, startDate, endDate },
  ],
});

// ─── GET ALL VEHICLES ─────────────────────────────────────────────────────────

export const useVehicles = (config: { enabled?: boolean } = {}) => {
  return useQuery({
    queryKey: vehicleKeys.all.queryKey,
    queryFn: (): Promise<Vehicle[]> => api.get("/vehicles"),
    enabled: config.enabled ?? true,
  });
};

// ─── GET VEHICLE BY ID ────────────────────────────────────────────────────────

export const useVehicle = (id: number, config: { enabled?: boolean } = {}) => {
  return useQuery({
    queryKey: vehicleKeys.detail(id).queryKey,
    queryFn: (): Promise<Vehicle> => api.get(`/vehicles/${id}`),
    enabled: !!id && (config.enabled ?? true),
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
    queryKey: vehicleKeys.availability(vehicleId, startDate, endDate).queryKey,
    queryFn: (): Promise<{ isAvailable: boolean }> =>
      api.get(
        `/reservations/check-availability?vehicleId=${vehicleId}&startDate=${startDate}&endDate=${endDate}`,
      ),
    enabled:
      !!vehicleId && !!startDate && !!endDate && (config.enabled ?? true),
  });
};

// ─── CALCULATE PRICE ──────────────────────────────────────────────────────────

export const useCalculatePrice = (
  vehicleId: number,
  startDate: string,
  endDate: string,
  config: { enabled?: boolean } = {},
) => {
  return useQuery({
    queryKey: vehicleKeys.calculatePrice(vehicleId, startDate, endDate)
      .queryKey,
    queryFn: (): Promise<number> =>
      api.get(
        `/vehicles/${vehicleId}/calculate-price?startDate=${startDate}&endDate=${endDate}`,
      ),
    enabled:
      !!vehicleId && !!startDate && !!endDate && (config.enabled ?? true),
  });
};

// ─── CREATE VEHICLE ───────────────────────────────────────────────────────────

export const useCreateVehicle = (
  config: UseMutationOptions<Vehicle, AxiosError, CreateVehicleDto> = {},
) => {
  return useMutation({
    mutationFn: (dto: CreateVehicleDto): Promise<Vehicle> =>
      api.post("/vehicles", dto),
    ...config,
  });
};

// ─── UPDATE VEHICLE ───────────────────────────────────────────────────────────

export const useUpdateVehicle = (
  config: UseMutationOptions<
    Vehicle,
    AxiosError,
    { id: number; dto: Partial<CreateVehicleDto> }
  > = {},
) => {
  return useMutation({
    mutationFn: ({ id, dto }): Promise<Vehicle> =>
      api.patch(`/vehicles/${id}`, dto),
    ...config,
  });
};

// ─── DELETE VEHICLE ───────────────────────────────────────────────────────────

export const useDeleteVehicle = (
  config: UseMutationOptions<void, AxiosError, number> = {},
) => {
  return useMutation({
    mutationFn: (id: number): Promise<void> => api.delete(`/vehicles/${id}`),
    ...config,
  });
};

// ─── TOGGLE AVAILABLE ─────────────────────────────────────────────────────────

export const useToggleVehicleAvailable = (
  config: UseMutationOptions<Vehicle, AxiosError, number> = {},
) => {
  return useMutation({
    mutationFn: (id: number): Promise<Vehicle> =>
      api.patch(`/vehicles/${id}/toggle-available`),
    ...config,
  });
};
