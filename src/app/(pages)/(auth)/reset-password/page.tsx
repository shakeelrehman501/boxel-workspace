"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

import {
  initialValues,
  resetPasswordFields,
  type FormValues,
} from "@/constants/reset-password-fields";

import { LoginForm } from "@/components/auth/login-form";
import { Spinner } from "@/components/ui/spinner";
import { useResetPasswordMutation } from "@/features/auth/auth.api";
import { normalizeError } from "@/lib/redux/api/apiError";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [formData, setFormData] = useState<FormValues>(initialValues);

  const [isRedirecting, setIsRedirecting] = useState(false);

  const [resetPassword, { isLoading, error, reset }] =
    useResetPasswordMutation();

  const apiError = error ? normalizeError(error) : null;

  const isBusy = isLoading || isRedirecting;

  // Check Reset Credentials
  useEffect(() => {
    const email = sessionStorage.getItem("resetEmail");
    const resetToken = sessionStorage.getItem("resetToken");

    if (!email || !resetToken) {
      sessionStorage.removeItem("resetEmail");
      sessionStorage.removeItem("resetToken");

      router.replace("/forgot-password");
    }
  }, [router]);

  // Handle Input Change
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) {
      reset();
    }
  };

  // Handle Form Submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isBusy) return;

    const email = sessionStorage.getItem("resetEmail");
    const resetToken = sessionStorage.getItem("resetToken");

    // Validate Reset Credentials
    if (!email || !resetToken) {
      sessionStorage.removeItem("resetEmail");
      sessionStorage.removeItem("resetToken");

      setIsRedirecting(true);

      toast.error("Invalid password reset request");
      router.replace("/forgot-password");
      return;
    }

    try {
      const response = await resetPassword({
        email,
        resetToken,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      }).unwrap();

      setIsRedirecting(true);

      // Clear Reset Credentials
      sessionStorage.removeItem("resetEmail");
      sessionStorage.removeItem("resetToken");

      // Clear Form
      setFormData(initialValues);

      // Success Message
      toast.success(response.message);

      // Redirect to Login
      router.replace("/login");
    } catch (error) {
      const apiError = normalizeError(error);

      // Handle Invalid or Expired Reset Token
      if (apiError.message === "Invalid or expired reset token") {
        sessionStorage.removeItem("resetEmail");
        sessionStorage.removeItem("resetToken");

        setIsRedirecting(true);

        toast.error(apiError.message);

        router.replace("/forgot-password");
        return;
      }

      // Check Password Field Errors
      const hasFieldErrors =
        apiError.fieldErrors?.password?.length ||
        apiError.fieldErrors?.confirmPassword?.length;

      if (!hasFieldErrors) {
        toast.error(apiError.message);
      }
    }
  };

  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-linear-to-br from-[#090d18] via-[#111526] to-[#181b34] px-5 py-10 text-slate-100 antialiased">
      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 -top-40 h-112 w-md rounded-full bg-indigo-500/10 blur-[120px]" />

        <div className="absolute -bottom-40 -right-40 h-112 w-md rounded-full bg-violet-600/10 blur-[120px]" />

        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_center,black,transparent_100%)]" />
      </div>

      {/* Reset Password Card */}
      <div className="w-full max-w-130">
        <div className="rounded-3xl border border-indigo-300/15 bg-white/3 p-1 shadow-2xl shadow-black/30">
          <section
            aria-labelledby="reset-password-title"
            className="overflow-hidden rounded-[1.375rem] border border-white/5 bg-[#0d1224]/90 backdrop-blur-xl"
          >
            {/* Header */}
            <header className="relative isolate overflow-hidden px-5 py-6 text-center sm:px-8 sm:py-8">
              {/* Header Background Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(129,140,248,0.18),transparent_80%)]"
              />

              <h1
                id="reset-password-title"
                className="bg-[linear-gradient(110deg,#f8fafc,#ddd6fe,#a5b4fc)] bg-clip-text text-2xl font-extrabold leading-tight tracking-[-0.04em] text-transparent sm:text-[28px]"
              >
                Reset your password
              </h1>

              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Create a new password for your account.
              </p>

              {/* Bottom Gradient Divider */}
              <div
                aria-hidden="true"
                className="absolute inset-x-5 bottom-0 h-px bg-linear-to-r from-transparent via-indigo-300/25 to-transparent sm:inset-x-8"
              />
            </header>

            {/* Form Body */}
            <div className="px-6 py-8 sm:px-8">
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                {/* Reset Password Fields */}
                <fieldset disabled={isBusy} className="grid gap-5">
                  {resetPasswordFields.map((field) => (
                    <LoginForm
                      key={field.name}
                      {...field}
                      error={apiError?.fieldErrors?.[field.name]?.[0] || ""}
                      value={formData[field.name]}
                      onChange={handleChange}
                    />
                  ))}
                </fieldset>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isBusy}
                  className="group mt-2 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#b1baff,#939bfc)] px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-indigo-950/30 transition-colors hover:bg-[linear-gradient(180deg,#c7d2fe,#a5b4fc)] motion-safe:active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isBusy ? (
                    <>
                      <Spinner />

                      {isRedirecting
                        ? "Redirecting..."
                        : "Resetting password..."}
                    </>
                  ) : (
                    <>
                      Reset password
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    </>
                  )}
                </button>
              </form>

              {/* Footer */}
              <footer className="mt-6 space-y-5">
                {/* Divider */}
                <div className="flex items-center gap-4">
                  <span className="h-px flex-1 bg-linear-to-r from-transparent to-indigo-300/20" />

                  <span className="text-xs font-medium tracking-widest text-slate-400">
                    OR
                  </span>

                  <span className="h-px flex-1 bg-linear-to-l from-transparent to-indigo-300/20" />
                </div>

                {/* Login Link */}
                <div className="flex w-full items-center justify-center gap-2 text-center text-sm">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 font-semibold text-indigo-300 hover:text-indigo-200 hover:underline"
                  >
                    Back to login
                  </Link>
                </div>
              </footer>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
