"use client";

import {
  useSession,
  signIn,
  signOut,
} from "next-auth/react";

import { useAppDispatch } from "@/lib/redux/store/hooks";
import { baseApi } from "@/lib/redux/api/base-api";
import type { LoginInput } from "@/schemas/auth.schema";

export const useAuth = () => {
  const { data: session, status } = useSession();
  const dispatch = useAppDispatch();

  const login = async (data: LoginInput) => {
    const result = await signIn("credentials", {
      ...data,
      redirect: false,
    });

    if (!result || result.error || !result.ok) {
      throw new Error("Invalid email or password");
    }

    dispatch(baseApi.util.resetApiState());

    return result;
  };

  const logout = async () => {
    await signOut({ redirect: false });

    dispatch(baseApi.util.resetApiState());
  };

  return {
    user: session?.user ?? null,

    role: session?.user,
    // role: session?.user?.role,

    isVerified: session?.user,
    // isVerified: session?.user?.isVerified ?? false,

    isAuthenticated: status === "authenticated",

    isInitialized: status !== "loading",

    isLoading: status === "loading",

    login,
    logout,
  };
};