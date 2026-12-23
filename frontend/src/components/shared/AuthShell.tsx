import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Sparkles, Volleyball } from "lucide-react";

interface AuthShellProps {
  kicker: string;
  title: string;
  highlight: string;
  subtitle: string;
  visualKicker: string;
  visualHeadline: string;
  visualBlurb: string;
  perks: string[];
  footer: ReactNode;
  children: ReactNode;
}

export function AuthShell({
  kicker,
  title,
  highlight,
  subtitle,
  visualKicker,
  visualHeadline,
  visualBlurb,
  perks,
  footer,
  children,
}: AuthShellProps) {
  return (
    <div className="flex min-h-screen bg-[#F4F6F0] p-3 font-poppins text-slate-900 sm:p-4 lg:p-5">
      <aside className="relative hidden w-[45%] shrink-0 overflow-hidden rounded-[2rem] bg-[#070C09] text-white lg:flex lg:flex-col xl:w-[47%]">
        <img
          src="/loginimage.jpg"
          alt="Young football fan running with the ball"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070C09]/90 via-[#070C09]/15 to-[#070C09]/95" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#070C09]/70 via-transparent to-transparent" />
        <div className="pointer-events-none absolute bottom-10 left-0 h-72 w-72 rounded-full bg-[#C8FF3D]/20 blur-[100px]" />

        <div className="relative z-10 flex items-center justify-between p-7 xl:p-9">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#C8FF3D] text-[#07100A]">
              <Volleyball className="size-5" />
            </span>
            <span className="font-Smooch text-2xl font-extrabold tracking-tight">
              Football<span className="text-[#C8FF3D]">hub</span>
            </span>
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C8FF3D]" />
            Matchday · 24/7
          </span>
        </div>

        <div className="absolute right-6 top-24 z-10 hidden rounded-2xl border border-white/10 bg-[#0B120E]/90 p-3.5 shadow-2xl backdrop-blur-xl xl:block">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#C8FF3D] text-[10px] font-extrabold text-[#07100A]">
              ARS
            </span>
            <div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                Live · 78'
              </div>
              <div className="font-Smooch text-lg font-extrabold">
                2 <span className="text-white/30">-</span> 1
              </div>
            </div>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[10px] font-extrabold">
              CHE
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="relative z-10 mt-auto p-7 xl:p-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C8FF3D] backdrop-blur">
            <Sparkles className="size-3" />
            {visualKicker}
          </span>
          <h2 className="mt-5 max-w-lg font-Smooch text-4xl font-extrabold leading-[1.02] tracking-tight xl:text-[3.25rem]">
            {visualHeadline}
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
            {visualBlurb}
          </p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {perks.map((perk) => (
              <li
                key={perk}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold backdrop-blur"
              >
                <Check className="size-3.5 text-[#C8FF3D]" />
                {perk}
              </li>
            ))}
          </ul>
        </motion.div>
      </aside>

      <main className="flex w-full flex-1 flex-col lg:w-[55%]">
        <header className="flex items-center justify-between gap-3 px-1 py-2 sm:px-3">
          <Link to="/" className="flex items-center gap-2 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0A110D] text-[#C8FF3D]">
              <Volleyball className="size-4" />
            </span>
            <span className="font-Smooch text-xl font-extrabold tracking-tight">
              Football<span className="text-emerald-600">hub</span>
            </span>
          </Link>
          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <ArrowLeft className="size-3.5" />
            Back to home
          </Link>
        </header>

        <div className="flex flex-1 items-center justify-center px-1 py-6 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-[460px]"
          >
            <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-[0_30px_80px_-50px_rgba(5,46,22,0.35)] sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
                <Sparkles className="size-3" />
                {kicker}
              </span>
              <h1 className="mt-5 font-Smooch text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-[2.75rem]">
                {title} <span className="text-emerald-600">{highlight}</span>
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-500">
                {subtitle}
              </p>
              <div className="mt-7">{children}</div>
            </div>

            <div className="mt-6 text-center text-sm text-slate-500">
              {footer}
            </div>
          </motion.div>
        </div>

        <p className="pb-2 text-center text-[11px] text-slate-400">
          © 2026 Football Hub · Made for the love of the game
        </p>
      </main>
    </div>
  );
}
