"use client";

import Link from "next/link";
import { Car, Fuel, Users, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Vehicle } from "@/src/types/vehicle.type";
import { useVehicles } from "@/src/vehicle/vehicle.service";

const VehicleCard = ({ vehicle }: { vehicle: Vehicle }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
        {vehicle.images && vehicle.images.length > 0 ? (
          <img
            src={vehicle.images[0]}
            alt={`${vehicle.brand} ${vehicle.model}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <Car className="h-24 w-24 text-gray-300" />
        )}
        <Badge className="absolute top-3 right-3 bg-blue-700">
          {vehicle.category}
        </Badge>
      </div>

      <CardContent className="p-4">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-1">
          {vehicle.brand} {vehicle.model}
        </h3>
        <p className="text-sm text-gray-500 mb-4">{vehicle.year}</p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="flex flex-col items-center gap-1 p-2 bg-gray-50 rounded-lg">
            <Users className="h-4 w-4 text-blue-700" />
            <span className="text-xs text-gray-600">
              {vehicle.seats} places
            </span>
          </div>
          <div className="flex flex-col items-center gap-1 p-2 bg-gray-50 rounded-lg">
            <Fuel className="h-4 w-4 text-blue-700" />
            <span className="text-xs text-gray-600">{vehicle.fuelType}</span>
          </div>
          <div className="flex flex-col items-center gap-1 p-2 bg-gray-50 rounded-lg">
            <Gauge className="h-4 w-4 text-blue-700" />
            <span className="text-xs text-gray-600">
              {vehicle.transmission}
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-blue-700">
            {vehicle.basePricePerDayTND}
          </span>
          <span className="text-sm text-gray-500">TND / jour</span>
        </div>
        <div className="flex gap-2 mt-1">
          <span className="text-xs text-gray-400">
            ≈ {vehicle.basePricePerDayUSD} USD
          </span>
          <span className="text-xs text-gray-400">•</span>
          <span className="text-xs text-gray-400">
            ≈ {vehicle.basePricePerDayEUR} EUR
          </span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Link href={`/vehicles/${vehicle.id}`} className="w-full">
          <Button className="w-full bg-blue-700 hover:bg-blue-800">
            Réserver maintenant
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export const FeaturedVehicles = () => {
  const { data: vehicles, isLoading } = useVehicles();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos véhicules disponibles
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Choisissez parmi notre large sélection de véhicules pour tous vos
            besoins de déplacement.
          </p>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-96 bg-gray-200 rounded-xl animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Vehicles Grid */}
        {vehicles && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.slice(0, 6).map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}

        {/* See All Button */}
        {vehicles && vehicles.length > 6 && (
          <div className="text-center mt-10">
            <Link href="/vehicles">
              <Button
                variant="outline"
                size="lg"
                className="border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white"
              >
                Voir tous les véhicules
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
