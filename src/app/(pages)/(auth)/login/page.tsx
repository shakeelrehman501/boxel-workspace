"use client";

import Link from "next/link";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

import Logo from "@/lib/Logo";
import {
  FormValues,
  initialValues,
  loginFields,
} from "@/constants/login-fields";
import { LoginForm } from "@/components/auth/login-form";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

export default function LoginPage() {
  const [formData, setFormData] = useState<FormValues>(initialValues);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    setIsLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (!res || res.error) {
        toast.error(res?.error ?? "Login failed. Please try again.");
        return;
      }

      toast.success("Login successful");

      router.replace("/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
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

      {/* Login Card */}
      <div className="w-full max-w-130">
        <div className="rounded-3xl border border-indigo-300/15 bg-white/3 p-1 shadow-2xl shadow-black/30">
          <section
            aria-labelledby="login-title"
            className="overflow-hidden rounded-[1.375rem] border border-white/5 bg-[#0d1224]/90 backdrop-blur-xl"
          >
            {/* Premium Header */}
            <header className="relative isolate overflow-hidden px-5 py-6 sm:px-8 sm:py-8">
              {/* Header Background Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(129,140,248,0.18),transparent_80%)]"
              />

              <div className="flex items-center gap-3 sm:gap-5">
                {/* Left Side — Logo */}
                <Link
                  href="/"
                  aria-label="Boxel Technology home"
                  className="inline-flex shrink-0 items-center justify-center rounded-lg"
                >
                  <Logo className="h-auto w-16 text-slate-100 sm:w-24" />
                </Link>

                {/* Vertical Divider */}
                <div
                  aria-hidden="true"
                  className="h-12 w-px shrink-0 bg-linear-to-b from-transparent via-indigo-300/25 to-transparent sm:h-16"
                />

                {/* Right Side — Heading */}
                <div className="min-w-0 flex-1">
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-300">
                    Welcome back
                  </p>

                  <h1
                    id="login-title"
                    className="bg-[linear-gradient(110deg,#f8fafc,#ddd6fe,#a5b4fc)] bg-clip-text text-lg font-extrabold leading-tight tracking-[-0.04em] text-transparent sm:text-[28px]"
                  >
                    Log in to your account
                  </h1>

                  <p className="mt-1.5 text-[12px] leading-relaxed text-slate-400 sm:text-[13px]">
                    Enter your credentials to access your workspace.
                  </p>
                </div>
              </div>

              {/* Bottom Gradient Divider */}
              <div
                aria-hidden="true"
                className="absolute inset-x-5 bottom-0 h-px bg-linear-to-r from-transparent via-indigo-300/25 to-transparent sm:inset-x-8"
              />
            </header>

            {/* Form Body */}
            <div className="px-6 py-8 sm:px-8">
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                {/* Login Fields */}
                <div className="grid gap-5">
                  {loginFields.map((field) => (
                    <LoginForm
                      key={field.name}
                      {...field}
                      error={""}
                      value={formData[field.name]}
                      onChange={handleChange}
                    />
                  ))}
                </div>
                {/* Forgot Password */}
                <div className="-mt-4 mr-1 flex justify-end">
                  <Link
                    href="/forgot-password"
                    className="text-[13px] font-medium text-indigo-300 transition-colors hover:text-indigo-200 hover:underline underline-offset-4"
                  >
                    Forgot password?
                  </Link>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  // disabled={isLoading}
                  className="group mt-2 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#b1baff,#939bfc)] px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-indigo-950/30 transition-colors hover:bg-[linear-gradient(180deg,#c7d2fe,#a5b4fc)] motion-safe:active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? (
                    <>
                      {" "}
                      <Spinner className="size-6 border-2" />
                      Logging in...
                    </>
                  ) : (
                    "Log in"
                  )}
                  {!isLoading && (
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    />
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

                {/* Signup Link */}
                <div className="flex w-full flex-wrap items-center justify-center gap-2 rounded-xl text-center text-sm transition-colors">
                  <span className="text-slate-400">
                    Do not have an account?
                  </span>

                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 font-semibold text-indigo-300 hover:text-indigo-200 hover:underline"
                  >
                    Create an account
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
