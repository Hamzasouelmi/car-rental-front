import {
  Shield,
  CreditCard,
  Clock,
  HeadphonesIcon,
  Car,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: Car,
    title: "Large choix de véhicules",
    description:
      "Des véhicules économiques aux SUV luxueux, trouvez le véhicule parfait pour vos besoins.",
  },
  {
    icon: CreditCard,
    title: "Paiement sécurisé",
    description:
      "Payez en toute sécurité via Konnect. Cartes tunisiennes et internationales acceptées.",
  },
  {
    icon: Clock,
    title: "Réservation rapide",
    description:
      "Réservez votre véhicule en moins de 5 minutes depuis votre téléphone ou ordinateur.",
  },
  {
    icon: Shield,
    title: "Sans mauvaises surprises",
    description:
      "Prix transparents, pas de frais cachés. Le prix affiché est le prix que vous payez.",
  },
  {
    icon: HeadphonesIcon,
    title: "Support 7j/7",
    description:
      "Notre équipe est disponible 7 jours sur 7 pour répondre à toutes vos questions.",
  },
  {
    icon: MapPin,
    title: "Partout en Tunisie",
    description:
      "Récupérez votre véhicule à notre agence ou demandez une livraison à votre adresse.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pourquoi nous choisir ?
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Nous mettons tout en œuvre pour vous offrir la meilleure expérience
            de location de voiture en Tunisie.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex gap-4 p-6 rounded-xl hover:bg-blue-50 transition-colors duration-200 group"
            >
              {/* Icon */}
              <div className="shrink-0">
                <div className="p-3 bg-blue-100 rounded-xl group-hover:bg-blue-200 transition-colors">
                  <feature.icon className="h-6 w-6 text-blue-700" />
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
