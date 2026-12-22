"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import {
  useForgotPasswordMutation,
  useVerifyOtpMutation,
} from "@/features/auth/auth.api";

import { normalizeError } from "@/lib/redux/api/apiError";
import { Spinner } from "@/components/ui/spinner";

export default function VerifyOtpPage() {
  const router = useRouter();

  const [email] = useState(() => {
    if (typeof window === "undefined") return "";

    return sessionStorage.getItem("resetEmail") || "";
  });
  const [otp, setOtp] = useState("");
  const [isRedirecting, setIsRedirecting] = useState(false);

  const [verifyOtp, { isLoading, error, reset }] = useVerifyOtpMutation();

  const [forgotPassword, { isLoading: isResending }] =
    useForgotPasswordMutation();

  const apiError = error ? normalizeError(error) : null;

  const isBusy = isLoading || isResending || isRedirecting;

  // Get Email
  useEffect(() => {
    const storedEmail = sessionStorage.getItem("resetEmail");

    if (!storedEmail) {
      router.replace("/forgot-password");
      return;
    }
  }, [router]);

  // Handle OTP Change
  const handleChange = (value: string) => {
    setOtp(value.replace(/\D/g, "").slice(0, 6));

    if (error) {
      reset();
    }
  };

  // Handle Form Submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isBusy || !email || otp.length !== 6) return;

    try {
      const response = await verifyOtp({
        email,
        otp,
      }).unwrap();

      const resetToken = response.data?.resetToken;

      if (!resetToken) {
        toast.error("Reset token not received");
        return;
      }

      // Store Reset Token
      sessionStorage.setItem("resetToken", resetToken);

      toast.success(response.message);

      setIsRedirecting(true);

      router.replace("/reset-password");
    } catch (error) {
      const apiError = normalizeError(error);

      if (!apiError.fieldErrors?.otp?.length) {
        toast.error(apiError.message);
      }
    }
  };

  // Handle Resend OTP
  const handleResendOtp = async () => {
    if (isBusy || !email) return;

    try {
      const response = await forgotPassword({
        email,
      }).unwrap();

      setOtp("");
      reset();

      toast.success(response.message);
    } catch (error) {
      const apiError = normalizeError(error);

      toast.error(apiError.message);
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

      {/* Verify OTP Card */}
      <div className="w-full max-w-130">
        <div className="rounded-3xl border border-indigo-300/15 bg-white/3 p-1 shadow-2xl shadow-black/30">
          <section className="overflow-hidden rounded-[1.375rem] border border-white/5 bg-[#0d1224]/90 backdrop-blur-xl">
            {/* Header */}
            <header className="relative isolate px-6 pb-6 pt-8 text-center sm:px-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(129,140,248,0.15),transparent_80%)]"
              />

              <h1 className="bg-[linear-gradient(110deg,#f8fafc,#ddd6fe,#a5b4fc)] bg-clip-text text-2xl font-extrabold tracking-[-0.04em] text-transparent sm:text-[28px]">
                Verify OTP
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Enter the 6-digit code sent to{" "}
                <span className="break-all font-semibold text-slate-200">
                  {email}
                </span>
              </p>
            </header>

            {/* Form Body */}
            <div className="px-6 pb-8 sm:px-8">
              <form className="space-y-5" onSubmit={handleSubmit}>
                {/* Success Message */}
                {email && (
                  <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-400">
                    OTP has been sent to your email.
                  </div>
                )}

                {/* OTP Input */}
                <div className="space-y-2">
                  <input
                    type="text"
                    name="otp"
                    aria-label="Verification code"
                    aria-invalid={!!apiError?.fieldErrors?.otp?.length}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="●●●●●●"
                    value={otp}
                    disabled={isBusy}
                    onChange={(e) => handleChange(e.target.value)}
                    className={`h-14 w-full rounded-xl border bg-white/4 px-4 text-center text-2xl font-semibold tracking-[0.5em] text-slate-100 outline-none transition-all placeholder:text-sm placeholder:text-slate-500 focus:ring-4 disabled:opacity-60 ${
                      apiError?.fieldErrors?.otp?.length
                        ? "border-red-500/60 focus:ring-red-500/10"
                        : "border-white/10 focus:border-indigo-400/60 focus:ring-indigo-500/10"
                    }`}
                  />

                  {/* OTP Field Errors */}
                  {apiError?.fieldErrors?.otp?.map((message, index) => (
                    <p key={index} className="text-sm text-red-400">
                      {message}
                    </p>
                  ))}
                </div>

                {/* Verify Button */}
                <button
                  type="submit"
                  disabled={isBusy || !email || otp.length !== 6}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#b1baff,#939bfc)] px-4 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-indigo-950/30 transition-all hover:bg-[linear-gradient(180deg,#c7d2fe,#a5b4fc)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading || isRedirecting ? (
                    <>
                      <Spinner />
                      VERIFYING OTP...
                    </>
                  ) : (
                    "VERIFY OTP"
                  )}
                </button>

                {/* Resend OTP */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 text-center text-sm">
                  <span className="text-slate-400">
                    Didn&apos;t receive the OTP?
                  </span>

                  <button
                    type="button"
                    disabled={isBusy || !email}
                    onClick={handleResendOtp}
                    className="cursor-pointer font-semibold text-indigo-300 transition-colors hover:text-indigo-200 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isResending ? "Sending..." : "Resend"}
                  </button>
                </div>

                {/* OR Divider */}
                <div className="flex items-center gap-4 py-1">
                  <div className="h-px flex-1 bg-linear-to-r from-transparent to-indigo-300/20" />

                  <span className="text-xs font-semibold text-slate-400">
                    OR
                  </span>

                  <div className="h-px flex-1 bg-linear-to-l from-transparent to-indigo-300/20" />
                </div>

                {/* Back to Login */}
                <Link
                  href="/login"
                  className="flex min-h-12 w-full items-center justify-center rounded-xl border border-indigo-400/40 px-4 py-3 text-sm font-semibold text-indigo-200 transition-all hover:border-indigo-400/70 hover:bg-indigo-500/10"
                >
                  BACK TO LOGIN
                </Link>
              </form>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
