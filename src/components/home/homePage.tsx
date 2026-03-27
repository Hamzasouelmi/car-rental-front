// app/page.tsx ou Home.tsx
"use client"; // <-- IMPORTANT

import { FeaturedVehicles } from "@/src/components/home/FeaturedVehicles";
import { HowItWorks } from "@/src/components/home/howItWorks";
import { WhyChooseUs } from "@/src/components/home/whyChooseUs";
import { Footer } from "@/src/components/layout/footer";
import { HeroSection } from "@/src/components/layout/heroSection";
import { Navbar } from "@/src/components/layout/navBar";
import { SearchBar, SearchFilters } from "@/src/components/home/SearchBar";

export default function Home() {
  const handleSearch = (filters: SearchFilters) => {
    console.log("Recherche avec :", filters);
    // Ici tu peux appeler ton API ou filtrer les véhicules
  };

  return (
    <main>
      <Navbar />
      <HeroSection />

      {/* Barre de recherche */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <SearchBar onSearch={handleSearch} />
      </div>

      <FeaturedVehicles />
      <WhyChooseUs />
      <HowItWorks />
      <Footer />
    </main>
  );
}
