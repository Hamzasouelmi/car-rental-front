import {
  createQueryKeys,
  inferQueryKeys,
} from "@lukemorales/query-key-factory";
import {
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import { AxiosError } from "axios";

import api from "../lib/api";
import { useAuthContext } from "../contexts/auth.contexts";
import { User } from "../types/user.type";
import { AuthResponse, LoginDto, SignUpDto } from "../types/auth.types";

// ─── QUERY KEYS ───────────────────────────────────────────────────────────────

export const authKeys = createQueryKeys("authService", {
  me: null,
});
type AuthKeys = inferQueryKeys<typeof authKeys>;

export type AuthError = {
  title: string;
  errorKey: "userexists" | "emailexists";
  statusCode: number;
};

// ─── GET CURRENT USER ─────────────────────────────────────────────────────────

export const useMe = (config: { enabled?: boolean } = {}) => {
  const { isAuthenticated } = useAuthContext();

  const { data: account, ...rest } = useQuery({
    queryKey: authKeys.me.queryKey,
    queryFn: (): Promise<User> => api.get("/auth/me"),
    enabled: isAuthenticated && (config.enabled ?? true),
  });

  const isAdmin = account?.role === "admin";

  return { account, isAdmin, ...rest };
};

// ─── LOGIN ────────────────────────────────────────────────────────────────────

export const useLogin = (
  config: Omit<
    UseMutationOptions<AuthResponse, AxiosError, LoginDto>,
    "mutationFn" | "onSuccess" | "onError" // Add onError here
  > & {
    onSuccess?: (data: AuthResponse) => void;
    onError?: (error: AxiosError) => void; // Add onError to the override
  } = {},
) => {
  const { updateToken } = useAuthContext();

  return useMutation({
    mutationFn: ({ email, password }: LoginDto): Promise<AuthResponse> =>
      api.post("/auth/login", { email, password }),
    ...config,
    onSuccess: (data: AuthResponse) => {
      updateToken(data?.token);
      config?.onSuccess?.(data);
    },
    onError: (error: AxiosError) => {
      config?.onError?.(error);
    },
  });
};
// ─── SIGNUP ───────────────────────────────────────────────────────────────────

export const useSignUp = (
  config: UseMutationOptions<User, AxiosError<AuthError>, SignUpDto> = {},
) => {
  return useMutation({
    mutationFn: ({
      firstName,
      lastName,
      email,
      password,
      phone,
    }: SignUpDto): Promise<User> =>
      api.post("/auth/signup", {
        firstName,
        lastName,
        email,
        password,
        phone,
      }),
    ...config,
  });
};

// ─── FORGOT PASSWORD ──────────────────────────────────────────────────────────

export const useForgotPassword = (
  config: UseMutationOptions<void, AxiosError, string> = {},
) => {
  return useMutation({
    mutationFn: (email: string): Promise<void> =>
      api.post("/auth/forgot-password", { email }),
    ...config,
  });
};

// ─── RESET PASSWORD ───────────────────────────────────────────────────────────
export const useResetPassword = (
  config: UseMutationOptions<
    void,
    AxiosError,
    { token: string; password: string }
  > = {},
) => {
  return useMutation({
    mutationFn: (payload: { token: string; password: string }): Promise<void> =>
      api.post("/auth/reset-password", payload),
    ...config,
  });
};
// ─── CONFIRM EMAIL ────────────────────────────────────────────────────────────

export const useConfirmEmail = (
  config: UseMutationOptions<void, AxiosError, { token: string }> = {},
) => {
  return useMutation({
    mutationFn: (payload: { token: string }): Promise<void> =>
      api.post("/auth/confirm-email", payload),
    ...config,
  });
};
