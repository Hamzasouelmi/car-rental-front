"use client";

import { useState } from "react";
import {
  Car,
  Fuel,
  Users,
  Gauge,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Navbar } from "@/src/components/layout/navBar";
import { Footer } from "@/src/components/layout/footer";
import { useVehicles } from "@/src/vehicle/vehicle.service";
import {
  Vehicle,
  VehicleCategory,
  FuelType,
  TransmissionType,
} from "@/src/types/vehicle.type";

export default function VehiclesPage() {
  const { data: vehicles, isLoading } = useVehicles();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    VehicleCategory | "all"
  >("all");
  const [selectedFuel, setSelectedFuel] = useState<FuelType | "all">("all");
  const [selectedTransmission, setSelectedTransmission] = useState<
    TransmissionType | "all"
  >("all");

  const categories: { value: VehicleCategory | "all"; label: string }[] = [
    { value: "all", label: "Tous" },
    { value: "economy", label: "Économique" },
    { value: "compact", label: "Compact" },
    { value: "suv", label: "SUV" },
    { value: "luxury", label: "Luxe" },
    { value: "van", label: "Van" },
  ];

  const filteredVehicles = vehicles?.filter((vehicle: Vehicle) => {
    const matchesSearch =
      vehicle.brand.toLowerCase().includes(search.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || vehicle.category === selectedCategory;
    const matchesFuel =
      selectedFuel === "all" || vehicle.fuelType === selectedFuel;
    const matchesTransmission =
      selectedTransmission === "all" ||
      vehicle.transmission === selectedTransmission;

    return (
      matchesSearch && matchesCategory && matchesFuel && matchesTransmission
    );
  });

  return (
    <main>
      <Navbar />

      {/* Header */}
      <section className="bg-blue-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Nos véhicules</h1>
          <p className="text-blue-200">
            {vehicles?.length ?? 0} véhicules disponibles
          </p>
        </div>
      </section>

      <section className="py-8 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-6">
                  <SlidersHorizontal className="h-5 w-5 text-blue-700" />
                  <h2 className="font-semibold text-gray-900">Filtres</h2>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Rechercher
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Marque, modèle..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Catégorie
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.value}
                        onClick={() => setSelectedCategory(cat.value)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          selectedCategory === cat.value
                            ? "bg-blue-700 text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fuel */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Carburant
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(
                      ["all", "petrol", "diesel", "electric", "hybrid"] as const
                    ).map((fuel) => (
                      <button
                        key={fuel}
                        onClick={() => setSelectedFuel(fuel)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          selectedFuel === fuel
                            ? "bg-blue-700 text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {fuel === "all" ? "Tous" : fuel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Transmission */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Transmission
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(["all", "manual", "automatic"] as const).map((trans) => (
                      <button
                        key={trans}
                        onClick={() => setSelectedTransmission(trans)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          selectedTransmission === trans
                            ? "bg-blue-700 text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {trans === "all"
                          ? "Tous"
                          : trans === "manual"
                            ? "Manuelle"
                            : "Automatique"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reset */}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory("all");
                    setSelectedFuel("all");
                    setSelectedTransmission("all");
                  }}
                >
                  Réinitialiser
                </Button>
              </div>
            </aside>

            {/* Vehicles Grid */}
            <div className="flex-1">
              {/* Loading */}
              {isLoading && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="h-96 bg-gray-200 rounded-xl animate-pulse"
                    />
                  ))}
                </div>
              )}

              {/* Empty */}
              {!isLoading && filteredVehicles?.length === 0 && (
                <div className="text-center py-16">
                  <Car className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Aucun véhicule trouvé
                  </h3>
                  <p className="text-gray-500">
                    Essayez de modifier vos filtres
                  </p>
                </div>
              )}

              {/* Grid */}
              {filteredVehicles && filteredVehicles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredVehicles.map((vehicle: Vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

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
        <h3 className="text-lg font-bold text-gray-900 mb-1">
          {vehicle.brand} {vehicle.model}
        </h3>
        <p className="text-sm text-gray-500 mb-4">{vehicle.year}</p>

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
