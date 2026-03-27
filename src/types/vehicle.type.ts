export type TransmissionType = "manual" | "automatic";
export type FuelType = "petrol" | "diesel" | "electric" | "hybrid";
export type VehicleCategory = "economy" | "compact" | "suv" | "luxury" | "van";

export type Vehicle = {
  id: number;
  brand: string;
  model: string;
  year: number;
  basePricePerDayTND: number;
  basePricePerDayUSD: number;
  basePricePerDayEUR: number;
  seats: number;
  transmission: TransmissionType;
  fuelType: FuelType;
  category: VehicleCategory;
  mileage: number;
  isAvailable: boolean;
  images: string[];
  description: string | null;
  pricings: VehiclePricing[];
  createdAt: string;
  updatedAt: string;
};

export type VehiclePricing = {
  id: number;
  label: string;
  startDate: string;
  endDate: string;
  pricePerDayTND: number;
  pricePerDayUSD: number;
  pricePerDayEUR: number;
  vehicleId: number;
};

export type CreateVehicleDto = {
  brand: string;
  model: string;
  year: number;
  basePricePerDayTND: number;
  basePricePerDayUSD: number;
  basePricePerDayEUR: number;
  seats: number;
  transmission: TransmissionType;
  fuelType: FuelType;
  category: VehicleCategory;
  mileage?: number;
  images?: string[];
  description?: string;
};
