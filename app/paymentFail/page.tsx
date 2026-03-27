"use client";

import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { XCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/src/components/layout/navBar";
import { Footer } from "@/src/components/layout/footer";

export default function PaymentFailPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paymentRef = searchParams.get("payment_ref");

  return (
    <main>
      <Navbar />

      <section className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl border border-gray-100 p-10 shadow-sm">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
                <XCircle className="h-12 w-12 text-red-500" />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-gray-900 mb-3">
              Paiement échoué
            </h1>
            <p className="text-gray-500 mb-6">
              Votre paiement na pas pu être traité. Veuillez réessayer ou
              contacter notre support.
            </p>

            {/* Payment Ref */}
            {paymentRef && (
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <p className="text-xs text-gray-400 mb-1">
                  Référence de paiement
                </p>
                <p className="text-sm font-mono font-medium text-gray-700">
                  {paymentRef}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <Button
                className="w-full bg-blue-700 hover:bg-blue-800"
                onClick={() => router.back()}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Réessayer
              </Button>
              <Link href="/">
                <Button variant="outline" className="w-full">
                  Retour à laccueil
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
