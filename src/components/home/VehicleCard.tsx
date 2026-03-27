// components/home/VehicleCard.tsx
"use client";

import React from "react";
import {
  StarIcon,
  UsersIcon,
  FunnelIcon,
  CogIcon,
} from "@heroicons/react/24/solid";
import { StarIcon as StarOutlineIcon } from "@heroicons/react/24/outline";
import { Card, CardImage, CardContent } from "../ui/Card";
import { Button } from "../ui/Button";
import { Vehicle } from "@/src/types/vehicle.type";

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicleId: number) => void;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  onSelect,
}) => {
  const getTransmissionIcon = (transmission: string) => {
    return transmission === "automatic" ? "Automatique" : "Manuelle";
  };

  const getCategoryLabel = (category: string) => {
    const categories: Record<string, string> = {
      economy: "Économique",
      compact: "Compacte",
      suv: "SUV",
      luxury: "Luxe",
      van: "Van",
    };
    return categories[category] || category;
  };

  return (
    <Card onClick={() => onSelect(vehicle.id)}>
      <CardImage
        src={vehicle.images?.[0] || "/images/placeholder-car.jpg"}
        alt={`${vehicle.brand} ${vehicle.model}`}
      />
      <CardContent>
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="text-sm text-gray-500">{vehicle.year}</p>
          </div>
          <div className="flex items-center">
            <StarIcon className="h-5 w-5 text-yellow-400" />
            <StarIcon className="h-5 w-5 text-yellow-400" />
            <StarIcon className="h-5 w-5 text-yellow-400" />
            <StarIcon className="h-5 w-5 text-yellow-400" />
            <StarOutlineIcon className="h-5 w-5 text-gray-300" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <UsersIcon className="h-4 w-4 mr-1" />
            <span>{vehicle.seats} places</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <CogIcon className="h-4 w-4 mr-1" />
            <span>{getTransmissionIcon(vehicle.transmission)}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <FunnelIcon className="h-4 w-4 mr-1" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
              {getCategoryLabel(vehicle.category)}
            </span>
          </div>
        </div>

        <div className="flex justify-between items-center border-t pt-4">
          <div>
            <span className="text-2xl font-bold text-blue-600">
              {vehicle.basePricePerDayTND} TND
            </span>
            <span className="text-gray-500 text-sm"> /jour</span>
          </div>
          <Button size="sm" onClick={() => onSelect(vehicle.id)}>
            Réserver
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
