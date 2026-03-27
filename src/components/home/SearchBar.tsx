// components/home/SearchBar.tsx
"use client";

import React, { useState } from "react";
import {
  CalendarIcon,
  MapPinIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { Input } from "../ui/input";
import { Button } from "../ui/Button";


interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  isLoading?: boolean;
}

export interface SearchFilters {
  location: string;
  startDate: string;
  endDate: string;
  passengers: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  isLoading,
}) => {
  const [filters, setFilters] = useState<SearchFilters>({
    location: "",
    startDate: "",
    endDate: "",
    passengers: 1,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-xl p-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          label="Lieu de prise en charge"
          placeholder="Où voulez-vous prendre la voiture ?"
          icon={<MapPinIcon className="h-5 w-5" />}
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          required
        />

        <Input
          label="Date de début"
          type="date"
          icon={<CalendarIcon className="h-5 w-5" />}
          value={filters.startDate}
          onChange={(e) =>
            setFilters({ ...filters, startDate: e.target.value })
          }
          required
        />

        <Input
          label="Date de fin"
          type="date"
          icon={<CalendarIcon className="h-5 w-5" />}
          value={filters.endDate}
          onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
          required
        />

        <Input
          label="Nombre de passagers"
          type="number"
          min="1"
          max="8"
          icon={<UsersIcon className="h-5 w-5" />}
          value={filters.passengers}
          onChange={(e) =>
            setFilters({ ...filters, passengers: parseInt(e.target.value) })
          }
          required
        />
      </div>

      <div className="mt-6">
        <Button type="submit" fullWidth isLoading={isLoading}>
          Rechercher des véhicules
        </Button>
      </div>
    </form>
  );
};
