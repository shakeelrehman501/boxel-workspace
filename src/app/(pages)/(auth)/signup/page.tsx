"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Logo from "@/lib/Logo";
import {
  signupFields,
  initialValues,
  FormValues,
} from "@/constants/signup-fields";
import { SignupForm } from "@/components/auth/signup-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRegisterUserMutation } from "@/features/auth/auth.api";
import type { SignupInput } from "@/schemas/auth.schema";
import { normalizeError } from "@/lib/redux/api/apiError";

import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";

export default function SignupPage() {
  const [formData, setFormData] = useState<FormValues>(initialValues);
  const router = useRouter();

  const [registerUser, { isLoading, error, reset }] = useRegisterUserMutation();

  const apiError = error ? normalizeError(error) : null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) reset();
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const user = await registerUser(formData as SignupInput).unwrap();
      console.log(user);

      toast.success(user?.message);

      setFormData(initialValues);
      router.replace("/login");
    } catch (error) {
      const apiError = normalizeError(error);
      if (!apiError.fieldErrors) {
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

      {/* Signup Card */}
      <div className="w-full max-w-155">
        <div className="rounded-3xl border border-indigo-300/15 bg-white/3 p-1.5 shadow-2xl shadow-black/30">
          <section
            aria-labelledby="signup-title"
            className="overflow-hidden rounded-[1.375rem] border border-white/5 bg-[#0d1224]/90 backdrop-blur-xl"
          >
            {/* Premium Header */}
            <header className="relative isolate overflow-hidden px-5 py-8 sm:px-9 sm:py-10">
              {/* Header Background Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(129,140,248,0.18),transparent_80%)]"
              />

              <div className="flex items-center gap-4 sm:gap-6">
                {/* Left Side — Logo */}
                <Link
                  href="/"
                  aria-label="Boxel Technology home"
                  className={`inline-flex shrink-0 items-center justify-center rounded-lg `}
                >
                  <Logo className="h-auto w-20 text-slate-100 sm:w-32" />
                </Link>

                {/* Vertical Divider */}
                <div
                  aria-hidden="true"
                  className="h-16 w-px shrink-0 bg-linear-to-b from-transparent via-indigo-300/25 to-transparent sm:h-20"
                />

                {/* Right Side — Heading */}
                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-300">
                    Welcome to Boxel
                  </p>

                  <h1
                    id="signup-title"
                    className="bg-[linear-gradient(110deg,#f8fafc,#ddd6fe,#a5b4fc)] bg-clip-text text-xl font-bold leading-tight tracking-[-0.04em] text-transparent sm:text-[30px]"
                  >
                    Create your account
                  </h1>

                  <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    Fill in your details to get started.
                  </p>
                </div>
              </div>

              {/* Bottom Gradient Divider */}
              <div
                aria-hidden="true"
                className="absolute inset-x-6 bottom-0 h-px bg-linear-to-r from-transparent via-indigo-300/25 to-transparent sm:inset-x-9"
              />
            </header>

            {/* Form Body */}
            <div className="px-6 py-8 sm:px-9">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-5 min-[480px]:grid-cols-2">
                  {signupFields.map((field) => (
                    <SignupForm
                      key={field.name}
                      {...field}
                      error={apiError?.fieldErrors?.[field.name]?.[0]}
                      value={formData[field.name]}
                      onChange={handleChange}
                    />
                  ))}
                </div>
                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`disabled:cursor-not-allowed disabled:opacity-60 group mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(180deg,#b1baff,#939bfc)] px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-indigo-950/30 transition-colors hover:bg-[linear-gradient(180deg,#c7d2fe,#a5b4fc)] motion-safe:active:scale-[0.99] cursor-pointer `}
                >
                  {isLoading ? (
                    <>
                      {" "}
                      <Spinner className="size-6 border-2" />
                      Creating account...
                    </>
                  ) : (
                    "Create account"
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

                {/* Login Button */}
                <div
                  className={` flex  w-full flex-wrap items-center justify-center gap-2 rounded-xl   text-center text-sm transition-colors`}
                >
                  <span className="text-slate-400">
                    Already have an account?
                  </span>
                  <Link href="/login">
                    <span className="inline-flex hover:underline items-center gap-2 font-semibold  text-indigo-300 group-hover:text-indigo-200">
                      Log in
                    </span>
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
