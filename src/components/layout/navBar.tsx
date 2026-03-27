"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Car } from "lucide-react";
import { useAuthContext } from "@/src/contexts/auth.contexts";
import { useMe } from "@/src/auth/auth.service";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, logout } = useAuthContext();
  const { isAdmin } = useMe();

  return (
    <nav className="bg-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* TOP BAR */}
        <div className="flex justify-between items-center h-16">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2">
            <Car className="h-8 w-8 text-yellow-300" />
            <span className="text-xl font-bold">Fox Rent A Car</span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/vehicles" className="hover:text-yellow-300">
              Véhicules
            </Link>
            <Link href="/#how-it-works" className="hover:text-yellow-300">
              Comment ça marche
            </Link>
            <Link href="/#contact" className="hover:text-yellow-300">
              Contact
            </Link>
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link href="/admin/dashboard">
                    <button className="bg-white text-blue-700 px-3 py-1 rounded-md font-medium hover:bg-gray-100">
                      Dashboard
                    </button>
                  </Link>
                )}

                <button
                  onClick={logout}
                  className="bg-red-500 px-3 py-1 rounded-md hover:bg-red-600"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <Link href="/login">
                <button className="bg-yellow-400 text-black px-3 py-1 rounded-md font-medium hover:bg-yellow-300">
                  Connexion
                </button>
              </Link>
            )}
          </div>

          {/* MOBILE BUTTON */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="md:hidden flex flex-col gap-4 pb-4">
            <Link href="/vehicles">Véhicules</Link>
            <Link href="/#how-it-works">Comment ça marche</Link>
            <Link href="/#contact">Contact</Link>

            {isAuthenticated ? (
              <>
                {isAdmin && <Link href="/admin/dashboard">Dashboard</Link>}
                <button onClick={logout}>Déconnexion</button>
              </>
            ) : (
              <Link href="/login">Connexion</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};
