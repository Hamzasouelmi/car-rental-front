"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Car, Calendar, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/src/components/layout/navBar";
import { Footer } from "@/src/components/layout/footer";
import { useVehicle } from "@/src/vehicle/vehicle.service";
import { useCreateReservation } from "@/src/reservation/reservation.service";
import { useInitiatePayment } from "@/src/payment.service/payment.service";
import { useState } from "react";
import { Reservation } from "@/src/types/reservation.type";
import { InitiatePaymentResponse } from "@/src/types/payment.type";

const reservationSchema = z.object({
  guestFirstName: z.string().min(2, "Prénom requis"),
  guestLastName: z.string().min(2, "Nom requis"),
  guestEmail: z.string().email("Email invalide"),
  guestPhone: z.string().min(8, "Téléphone requis"),
  notes: z.string().optional(),
});

type ReservationForm = z.infer<typeof reservationSchema>;

export default function ReservationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const vehicleId = Number(searchParams.get("vehicleId"));
  const startDate = searchParams.get("startDate") ?? "";
  const endDate = searchParams.get("endDate") ?? "";

  const [reservationId, setReservationId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data: vehicle } = useVehicle(vehicleId);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReservationForm>({
    resolver: zodResolver(reservationSchema),
  });

  const { mutate: createReservation, isPending: isCreating } =
    useCreateReservation({
      onSuccess: (data: Reservation) => {
        setReservationId(data.id);
      },
      onError: () => {
        setError("Une erreur est survenue lors de la réservation.");
      },
    });

  const { mutate: initiatePayment, isPending: isPaying } = useInitiatePayment({
    onSuccess: (data: InitiatePaymentResponse) => {
      window.location.href = data.paymentUrl;
    },
    onError: () => {
      setError("Une erreur est survenue lors du paiement.");
    },
  });
  const onSubmit = (data: ReservationForm) => {
    setError(null);
    createReservation({
      vehicleId,
      startDate,
      endDate,
      ...data,
    });
  };

  const handlePayment = () => {
    if (!reservationId) return;
    initiatePayment({ reservationId });
  };

  return (
    <main>
      <Navbar />

      <section className="py-8 bg-gray-50 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Réservation</h1>

          {/* Vehicle Summary */}
          {vehicle && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Récapitulatif
              </h2>
              <div className="flex items-center gap-4">
                <div className="w-20 h-16 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Car className="h-8 w-8 text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">
                    {vehicle.brand} {vehicle.model}
                  </p>
                  <p className="text-sm text-gray-500">{vehicle.year}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-700 text-lg">
                    {vehicle.basePricePerDayTND} TND
                  </p>
                  <p className="text-xs text-gray-400">par jour</p>
                </div>
              </div>

              {/* Dates */}
              <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4 text-blue-700" />
                  <span>Du {startDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4 text-blue-700" />
                  <span>Au {endDate}</span>
                </div>
              </div>
            </div>
          )}

          {/* Reservation Created — Payment Step */}
          {reservationId ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Réservation créée !
              </h2>
              <p className="text-gray-500 mb-8">
                Votre réservation a été créée avec succès. Procédez au paiement
                pour la confirmer.
              </p>
              <Button
                size="lg"
                className="bg-blue-700 hover:bg-blue-800 w-full"
                onClick={handlePayment}
                disabled={isPaying}
              >
                {isPaying ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Redirection...
                  </>
                ) : (
                  "Procéder au paiement"
                )}
              </Button>
            </div>
          ) : (
            /* Guest Form */
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Vos informations
              </h2>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 mb-6 text-sm">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* First Name & Last Name */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="guestFirstName">Prénom</Label>
                    <Input
                      id="guestFirstName"
                      placeholder="John"
                      {...register("guestFirstName")}
                      className={errors.guestFirstName ? "border-red-500" : ""}
                    />
                    {errors.guestFirstName && (
                      <p className="text-red-500 text-xs">
                        {errors.guestFirstName.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="guestLastName">Nom</Label>
                    <Input
                      id="guestLastName"
                      placeholder="Doe"
                      {...register("guestLastName")}
                      className={errors.guestLastName ? "border-red-500" : ""}
                    />
                    {errors.guestLastName && (
                      <p className="text-red-500 text-xs">
                        {errors.guestLastName.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <Label htmlFor="guestEmail">Email</Label>
                  <Input
                    id="guestEmail"
                    type="email"
                    placeholder="votre@email.com"
                    {...register("guestEmail")}
                    className={errors.guestEmail ? "border-red-500" : ""}
                  />
                  {errors.guestEmail && (
                    <p className="text-red-500 text-xs">
                      {errors.guestEmail.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <Label htmlFor="guestPhone">Téléphone</Label>
                  <Input
                    id="guestPhone"
                    type="tel"
                    placeholder="+216 XX XXX XXX"
                    {...register("guestPhone")}
                    className={errors.guestPhone ? "border-red-500" : ""}
                  />
                  {errors.guestPhone && (
                    <p className="text-red-500 text-xs">
                      {errors.guestPhone.message}
                    </p>
                  )}
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <Label htmlFor="notes">
                    Notes{" "}
                    <span className="text-gray-400 font-normal">
                      (optionnel)
                    </span>
                  </Label>
                  <Input
                    id="notes"
                    placeholder="Demandes spéciales..."
                    {...register("notes")}
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full bg-blue-700 hover:bg-blue-800"
                  size="lg"
                  disabled={isCreating}
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Création en cours...
                    </>
                  ) : (
                    "Confirmer la réservation"
                  )}
                </Button>
              </form>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
