"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Car,
  Fuel,
  Users,
  Gauge,
  Calendar,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/src/components/layout/navBar";
import { Footer } from "@/src/components/layout/footer";
import {
  useVehicle,
  useCheckAvailability,
  useCalculatePrice,
} from "@/src/vehicle/vehicle.service";

export default function VehicleDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const vehicleId = Number(id);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const { data: vehicle, isLoading } = useVehicle(vehicleId);

  const { data: availability } = useCheckAvailability(
    vehicleId,
    startDate,
    endDate,
  );

  const { data: totalPrice } = useCalculatePrice(vehicleId, startDate, endDate);

  const handleReserve = () => {
    if (!startDate || !endDate) return;
    router.push(
      `/reservation?vehicleId=${vehicleId}&startDate=${startDate}&endDate=${endDate}`,
    );
  };

  if (isLoading) {
    return (
      <main>
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="h-96 bg-gray-200 rounded-xl animate-pulse" />
        </div>
        <Footer />
      </main>
    );
  }

  if (!vehicle) return null;

  return (
    <main>
      <Navbar />

      <section className="py-8 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back */}
          <Link
            href="/vehicles"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-700 mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux véhicules
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left — Image & Details */}
            <div>
              {/* Image */}
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-6">
                <div className="relative h-72 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  {vehicle.images && vehicle.images.length > 0 ? (
                    <img
                      src={vehicle.images[0]}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Car className="h-32 w-32 text-gray-300" />
                  )}
                  <Badge className="absolute top-4 right-4 bg-blue-700">
                    {vehicle.category}
                  </Badge>
                </div>
              </div>

              {/* Info */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-1">
                  {vehicle.brand} {vehicle.model}
                </h1>
                <p className="text-gray-500 mb-6">{vehicle.year}</p>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl">
                    <Users className="h-6 w-6 text-blue-700" />
                    <span className="text-sm font-medium text-gray-700">
                      {vehicle.seats} places
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl">
                    <Fuel className="h-6 w-6 text-blue-700" />
                    <span className="text-sm font-medium text-gray-700">
                      {vehicle.fuelType}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl">
                    <Gauge className="h-6 w-6 text-blue-700" />
                    <span className="text-sm font-medium text-gray-700">
                      {vehicle.transmission}
                    </span>
                  </div>
                </div>

                {/* Description */}
                {vehicle.description && (
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {vehicle.description}
                  </p>
                )}
              </div>
            </div>

            {/* Right — Booking */}
            <div>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Réserver ce véhicule
                </h2>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-bold text-blue-700">
                    {vehicle.basePricePerDayTND}
                  </span>
                  <span className="text-gray-500">TND / jour</span>
                </div>

                {/* Dates */}
                <div className="space-y-4 mb-6">
                  <div className="space-y-1.5">
                    <Label htmlFor="startDate">
                      <Calendar className="h-4 w-4 inline mr-1" />
                      Date de début
                    </Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={startDate}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="endDate">
                      <Calendar className="h-4 w-4 inline mr-1" />
                      Date de fin
                    </Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={endDate}
                      min={startDate || new Date().toISOString().split("T")[0]}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </div>

                {/* Availability */}
                {startDate && endDate && availability && (
                  <div
                    className={`flex items-center gap-2 p-3 rounded-lg mb-4 text-sm ${
                      availability.isAvailable
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    <CheckCircle className="h-4 w-4" />
                    {availability.isAvailable
                      ? "Véhicule disponible pour cette période"
                      : "Véhicule non disponible pour cette période"}
                  </div>
                )}

                {/* Total Price */}
                {totalPrice && startDate && endDate && (
                  <div className="bg-blue-50 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Prix total</span>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-700">
                          {totalPrice} TND
                        </p>
                        <p className="text-xs text-gray-400">
                          ≈ {vehicle.basePricePerDayUSD} USD / jour
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Reserve Button */}
                <Button
                  className="w-full bg-blue-700 hover:bg-blue-800"
                  size="lg"
                  disabled={
                    !startDate || !endDate || !availability?.isAvailable
                  }
                  onClick={handleReserve}
                >
                  Réserver maintenant
                </Button>

                <p className="text-center text-xs text-gray-400 mt-3">
                  Aucun paiement requis pour réserver
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
