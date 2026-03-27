"use client";

import React, { useCallback, useContext, useState } from "react";

type AuthContextValue = {
  isAuthenticated: boolean;
  token: string | null;
  updateToken(token?: string | null): void;
  logout(): void;
};

export const AUTH_TOKEN_KEY = "authToken";

const AuthContext = React.createContext<AuthContextValue>(
  {} as AuthContextValue,
);
export const useAuthContext = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // ✅ initialisation directe (PAS de useEffect)
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(AUTH_TOKEN_KEY);
  });

  const handleUpdateToken = useCallback((newToken?: string | null) => {
    if (!newToken) {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      setToken(null);
    } else {
      localStorage.setItem(AUTH_TOKEN_KEY, newToken);
      setToken(newToken);
    }
  }, []);

  const handleLogout = useCallback(() => {
    handleUpdateToken(null);
    window.location.href = "/login";
  }, [handleUpdateToken]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!token,
        token,
        updateToken: handleUpdateToken,
        logout: handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
