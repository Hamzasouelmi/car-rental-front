import Link from "next/link";
import { Search, CalendarCheck, CreditCard, Car } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Choisissez votre véhicule",
    description:
      "Parcourez notre catalogue de véhicules et choisissez celui qui correspond à vos besoins et votre budget.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Faites votre réservation",
    description:
      "Sélectionnez vos dates de location et remplissez vos informations. Rapide et simple en quelques clics.",
  },
  {
    number: "03",
    icon: CreditCard,
    title: "Payez en ligne",
    description:
      "Réglez votre réservation en toute sécurité via Konnect. Carte tunisienne ou internationale acceptée.",
  },
  {
    number: "04",
    icon: Car,
    title: "Profitez de votre location",
    description:
      "Récupérez votre véhicule à notre agence et profitez de votre location en toute tranquillité.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Louer une voiture na jamais été aussi simple. Suivez ces 4 étapes et
            profitez de votre véhicule.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-blue-100 z-0 -translate-y-1/2" />
              )}

              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Step Number & Icon */}
                <div className="relative mb-4">
                  <div className="w-20 h-20 bg-blue-700 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
                    <step.icon className="h-9 w-9 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-gray-900">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/vehicles">
            <Button
              size="lg"
              className="bg-blue-700 hover:bg-blue-800 text-white px-8"
            >
              Commencer maintenant
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
