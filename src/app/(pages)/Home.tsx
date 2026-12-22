import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Box, LogIn } from "lucide-react";

const focusStyle =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300";

const actionStyle = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold motion-safe:transition-colors ${focusStyle}`;

export default function HomePage() {
  return (
    <main className="relative isolate flex min-h-dvh items-center overflow-hidden bg-linear-to-br from-[#090d18] via-[#111526] to-[#181b34] text-slate-100 antialiased">

      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 -top-40 h-112 w-md rounded-full bg-indigo-500/5 blur-[120px]" />

        <div className="absolute -bottom-40 -right-40 h-112 w-md rounded-full bg-violet-600/1 blur-[60px]" />

        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_center,black,transparent_100%)]" />
      </div>

      {/* Main Content */}
      <div className="mx-auto grid w-full max-w-350 items-center gap-8 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <section
          aria-labelledby="welcome-title"
          className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none"
        >
          <Link
            href="/"
            className={`inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-slate-200 hover:bg-white/10 ${focusStyle}`}
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[linear-gradient(145deg,#a5a9ff,#784cf5)] text-white">
              <Box aria-hidden="true" className="h-4 w-4" />
            </span>

            Boxel Workspace
          </Link>

          <h1 id="welcome-title" className="mt-7 tracking-tight">
            <span className="block text-xl font-medium text-slate-300 sm:text-2xl">
              Welcome to
            </span>

            <span className="mt-2 block text-pretty bg-[linear-gradient(100deg,#ddd6fe,#a5b4fc)] bg-clip-text text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.045em] text-transparent">
              Boxel Technology Workspace
            </span>
          </h1>

          <p className="mt-4 max-w-sm text-base leading-7 text-slate-300">
            Create an account or log in to manage your tasks, attendance, and
            deadlines in one place.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 grid gap-3 min-[420px]:grid-cols-2">
            <Link
              href="/signup"
              className={`${actionStyle} group bg-[linear-gradient(180deg,#b1baff,#939bfc)] text-slate-950 shadow-md shadow-indigo-950/30 hover:bg-[linear-gradient(180deg,#c7d2fe,#a5b4fc)]`}
            >
              Create account

              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="/login"
              className={`${actionStyle} border border-white/15 bg-white/5 text-slate-100 hover:border-indigo-300/40 hover:bg-white/10`}
            >
              <LogIn
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
              />

              Log in
            </Link>
          </div>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            After signing in, you’ll go straight to your dashboard.
          </p>
        </section>

        {/* Dashboard Preview */}
        <figure className="mx-auto w-full min-w-0 max-w-md rounded-3xl border border-indigo-300/15 bg-white/3 p-1.5 shadow-xl shadow-black/25 lg:max-w-none">
          <Image
            src="/workspace-preview.png"
            loading="eager"
            alt="Boxel dashboard preview showing open tasks, attendance, and upcoming deadlines"
            width={700}
            height={500}
            sizes="(min-width: 1216px) 623px, (min-width: 1024px) calc(57.5vw - 76px), (min-width: 488px) 434px, calc(100vw - 54px)"
            className="block h-auto w-full rounded-[1.125rem]"
          />
        </figure>
      </div>
    </main>
  );
}