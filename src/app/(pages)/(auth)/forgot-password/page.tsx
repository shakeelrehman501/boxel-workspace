"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { useForgotPasswordMutation } from "@/features/auth/auth.api";
import { normalizeError } from "@/lib/redux/api/apiError";
import { Spinner } from "@/components/ui/spinner";
import { forgotPasswordFields } from "@/constants/forgot-password-field";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();
  const [forgotPassword, { isLoading, error, reset }] =
    useForgotPasswordMutation();

  const apiError = error ? normalizeError(error) : null;

  // Handle Email Change
  const handleChange = (value: string) => {
    setEmail(value);
    if (error) {
      reset();
    }
  };

  // Handle Form Submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isLoading) return;

    try {
      const response = await forgotPassword({ email }).unwrap();

      sessionStorage.removeItem("resetToken");
      sessionStorage.setItem("resetEmail", email);

      toast.success(response.message);

      router.replace("/verify-otp");
    } catch (error) {
      const apiError = normalizeError(error);

      if (!apiError.fieldErrors?.email?.length) {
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

      {/* Forgot Password Card */}
      <div className="w-full max-w-130">
        <div className="rounded-3xl border border-indigo-300/15 bg-white/3 p-1 shadow-2xl shadow-black/30">
          <section
            aria-labelledby="forgot-password-title"
            className="overflow-hidden rounded-[1.375rem] border border-white/5 bg-[#0d1224]/90 backdrop-blur-xl"
          >
            {/* Header */}
            <header className="relative isolate overflow-hidden px-6 pb-6 pt-8 text-center sm:px-8">
              {/* Header Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(129,140,248,0.15),transparent_80%)]"
              />

              <h1
                id="forgot-password-title"
                className="bg-[linear-gradient(110deg,#f8fafc,#ddd6fe,#a5b4fc)] bg-clip-text text-2xl font-extrabold tracking-[-0.04em] text-transparent sm:text-[28px]"
              >
                Forgot your password?
              </h1>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                Enter your registered email address and we&apos;ll send you a
                6-digit OTP.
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
                {/* Email Field */}
                {forgotPasswordFields.map((field) => (
                  <ForgotPasswordForm
                    key={field.name}
                    {...field}
                    value={email}
                    error={apiError?.fieldErrors?.email?.join("\n") ?? ""}
                    onChange={(e) => handleChange(e.target.value)}
                  />
                ))}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group mt-2 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#b1baff,#939bfc)] px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-indigo-950/30 transition-colors hover:bg-[linear-gradient(180deg,#c7d2fe,#a5b4fc)] motion-safe:active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      <Spinner className="size-6 border-2" />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      Send OTP
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 shrink-0"
                      />
                    </>
                  )}
                </button>
              </form>

              {/* Footer */}
              <footer className="mt-7 space-y-5">
                {/* Divider */}
                <div className="h-px bg-linear-to-r from-transparent via-indigo-300/20 to-transparent" />

                {/* Back to Login */}
                <div className="flex justify-center">
                  <Link
                    href="/login"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition-colors hover:text-indigo-200"
                  >
                    <ArrowLeft
                      aria-hidden="true"
                      className="size-4 transition-transform group-hover:-translate-x-1"
                    />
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
