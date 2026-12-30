import LiveMatches from "@/components/shared/LiveMatches";
import Navbar from "@/components/shared/Navbar";
import { Button } from "@/components/ui/button";
import { isAuthenticated } from "@/lib/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  BotMessageSquare,
  CalendarDays,
  ChartBar,
  Check,
  Clock12,
  Flame,
  MessagesSquare,
  Radio,
  Sparkles,
  Star,
  Trophy,
  UserPen,
  Volleyball,
} from "lucide-react";

export const Route = createFileRoute("/matches")({
  beforeLoad: () => isAuthenticated(),
  component: Matches,
});

const navItems = [
  { to: "/matches", label: "Matches", icon: Volleyball },
  { to: "/editProfile", label: "Profile", icon: UserPen },
  { to: "/posts", label: "Posts", icon: BookOpen },
  { to: "/footballAi", label: "Football AI", icon: BotMessageSquare },
  { to: "/polls", label: "Polls", icon: ChartBar },
  { to: "/rooms", label: "Rooms", icon: MessagesSquare },
] as const;

const tickerWords = [
  "Live scores",
  "Today's fixtures",
  "Matchday is here",
  "Every league",
  "Kick-off soon",
  "Never miss a goal",
];

function FeedNav() {
  return (
    <nav className="rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-[0_24px_60px_-48px_rgba(5,46,22,0.3)]">
      <p className="px-2.5 pb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
        Explore the hub
      </p>
      <div className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.to === "/matches";
          return (
            <Link
              key={item.to}
              to={item.to}
              className={
                isActive
                  ? "flex items-center gap-3 rounded-2xl bg-[#0A110D] px-3.5 py-3 text-sm font-bold text-white"
                  : "flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
              }
            >
              <Icon
                className={
                  isActive ? "size-4 text-[#C8FF3D]" : "size-4 text-slate-400"
                }
              />
              {item.label}
              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#C8FF3D]" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function MatchCardDemo() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B120E]/90 p-4 shadow-2xl">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
          <Trophy className="size-3.5 text-[#C8FF3D]" />
          Champions League
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-red-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
          72'
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex flex-1 flex-col items-center gap-2">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 font-Smooch text-sm font-extrabold text-white">
            RM
          </span>
          <span className="text-center text-xs font-bold text-white/80">
            Real Madrid
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-Smooch text-3xl font-extrabold tracking-tight">
            2 - 1
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
            Live
          </span>
        </div>
        <div className="flex flex-1 flex-col items-center gap-2">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 font-Smooch text-sm font-extrabold text-white">
            FCB
          </span>
          <span className="text-center text-xs font-bold text-white/80">
            Barcelona
          </span>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] font-semibold text-white/45">
        <Clock12 className="size-3.5 text-[#C8FF3D]" />
        Second half · Santiago Bernabéu
      </div>
    </div>
  );
}

function TodayCard() {
  const today = new Date().toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]">
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
        <CalendarDays className="size-3" />
        Matchday
      </span>
      <p className="mt-4 font-Smooch text-2xl font-bold leading-tight">
        {today}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-slate-500">
        Follow every kick-off, live score and result as it happens across the
        leagues you love.
      </p>
      <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        <span className="rounded-full bg-[#0A110D] px-3.5 py-1.5 text-xs font-bold text-[#C8FF3D]">
          Live scores
        </span>
        <span className="rounded-full border border-[#C8FF3D]/60 bg-[#EAF8D8] px-3.5 py-1.5 text-xs font-bold text-emerald-700">
          Fixtures
        </span>
        <span className="rounded-full border border-emerald-100 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700">
          Results
        </span>
      </div>
    </div>
  );
}

function FairGameCard() {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0A110D] p-5 text-white shadow-[0_28px_70px_-40px_rgba(7,16,10,0.8)]">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8FF3D]">
          <Star className="size-3 fill-[#C8FF3D]" />
          Fan code
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#C8FF3D]/15 text-[#C8FF3D]">
          <Check className="size-4" />
        </span>
      </div>
      <h3 className="mt-3 font-Smooch text-2xl font-extrabold leading-tight">
        Football is fair game.
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-white/60">
        Every club, every opinion, one community. Respect the badge, enjoy the
        banter.
      </p>
      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
        <img
          src="/Fifa.png"
          alt="Football is fair game"
          className="h-40 w-full object-cover"
        />
      </div>
    </div>
  );
}

function PollCta() {
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-[#C8FF3D]/60 bg-[#EAF8D8] p-6">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D]">
        <ChartBar className="size-5" />
      </span>
      <h3 className="mt-4 font-Smooch text-2xl font-bold">
        Predict tonight's result
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
        Back your pick for tonight's fixtures and see what the stands think.
      </p>
      <Button
        asChild
        className="mt-4 h-auto w-fit rounded-full bg-[#0A110D] px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600"
      >
        <Link to="/polls">
          Open polls
          <ArrowUpRight className="size-4" />
        </Link>
      </Button>
    </div>
  );
}

function Matches() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F6F0] font-poppins text-slate-900">
      <Navbar />

      <section className="relative overflow-hidden bg-[#070C09] text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
          <div className="absolute right-[-10%] top-[-20%] h-[34rem] w-[34rem] rounded-full bg-[#C8FF3D]/15 blur-[130px]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF3D] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8FF3D]" />
                </span>
                Matchday · live scores
              </div>

              <h1 className="mt-6 font-Smooch text-[2.7rem] font-extrabold leading-[0.98] tracking-tight sm:text-5xl xl:text-6xl">
                Every fixture, every goal,{" "}
                <span className="text-[#C8FF3D]">live.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65">
                Follow today's matches in real time — kick-off times, live
                scorelines and results from all the leagues you care about, all
                in one place.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Live scores", "Today's fixtures", "Every league"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/85 backdrop-blur"
                    >
                      <Check className="size-3.5 text-[#C8FF3D]" />
                      {tag}
                    </span>
                  )
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[#C8FF3D]/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#C8FF3D] text-[#07100A]">
                      <Volleyball className="size-4" />
                    </span>
                    <div>
                      <p className="font-Smooch text-lg font-bold leading-none">
                        Live matchday
                      </p>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                        Scores as they happen
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-red-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
                    Live
                  </span>
                </div>

                <div className="mt-6">
                  <MatchCardDemo />
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-white/45">
                  <Check className="size-3.5 text-[#C8FF3D]" />
                  Scores update automatically while the ball is in play.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative overflow-hidden border-y border-white/10 bg-[#C8FF3D] py-3 text-[#07100A]">
          <div className="flex w-max animate-marquee items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex items-center"
                aria-hidden={copy === 1}
              >
                {tickerWords.map((word) => (
                  <span
                    key={word}
                    className="flex items-center gap-6 px-6 text-xs font-extrabold uppercase tracking-[0.28em] sm:text-sm"
                  >
                    {word}
                    <Star className="size-3.5 fill-[#07100A]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.to === "/matches";
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  isActive
                    ? "inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0A110D] px-4 py-2 text-xs font-bold text-white"
                    : "inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
                }
              >
                <Icon
                  className={
                    isActive
                      ? "size-3.5 text-[#C8FF3D]"
                      : "size-3.5 text-slate-400"
                  }
                />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_300px]">
          <aside className="hidden lg:block">
            <div className="sticky top-6 flex flex-col gap-4">
              <FeedNav />
              <div className="relative overflow-hidden rounded-[1.75rem] bg-[#0A110D] p-5 text-white shadow-[0_24px_60px_-40px_rgba(10,17,13,0.8)]">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C8FF3D]/20 blur-2xl" />
                <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-[#C8FF3D] text-[#07100A]">
                  <Flame className="size-5" />
                </span>
                <p className="relative mt-3 font-Smooch text-xl font-bold leading-tight">
                  Ninety minutes, non-stop.
                </p>
                <p className="relative mt-1.5 text-sm leading-relaxed text-white/60">
                  Catch every kick-off and never miss a late winner.
                </p>
              </div>
            </div>
          </aside>

          <main className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4 px-1">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Match centre
                </span>
                <h2 className="mt-2 font-Smooch text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Latest matches
                </h2>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-500 sm:inline-flex">
                <Radio className="size-3.5 text-red-500" />
                Live scores
              </span>
            </div>

            <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#EAF8D8] text-emerald-700">
                    <Volleyball className="size-4" />
                  </span>
                  <div>
                    <p className="font-Smooch text-lg font-bold leading-none">
                      Live scoreboard
                    </p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Updated in real time
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-red-500">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                  Live
                </span>
              </div>
              <div className="p-3 sm:p-5">
                <LiveMatches />
              </div>
            </div>

            <div className="flex flex-col items-center rounded-[1.75rem] border border-dashed border-slate-300 bg-white/70 px-6 py-8 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700">
                <Sparkles className="size-5" />
              </span>
              <h3 className="mt-3 font-Smooch text-2xl font-bold">
                Got a take on the games?
              </h3>
              <p className="mt-1.5 max-w-sm text-[15px] leading-relaxed text-slate-500">
                Head to the fan zone and share your matchday reactions with the
                rest of the stands.
              </p>
              <Button
                asChild
                className="mt-4 h-auto w-fit rounded-full bg-[#0A110D] px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600"
              >
                <Link to="/posts">
                  Open the fan feed
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
          </main>

          <aside className="hidden flex-col gap-5 xl:flex">
            <TodayCard />
            <FairGameCard />
            <PollCta />
          </aside>
        </div>
      </div>
    </div>
  );
}
