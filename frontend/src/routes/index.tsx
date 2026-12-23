import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CardCarousel } from "@/components/ui/card-carousel";
import { Typewriter } from "@/components/ui/typewriter";
import Navbar from "@/components/shared/Navbar";
import { Footer } from "@/components/ui/footer";
import { images } from "../../constants/data";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BotMessageSquare,
  Check,
  CirclePlus,
  Clock3,
  Github,
  Heart,
  MessageCircle,
  Radio,
  Sparkles,
  Star,
  Trophy,
  Tv,
  Twitter,
  Users,
  Volleyball,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Home,
});

const leagueTicker = [
  "Premier League",
  "Champions League",
  "La Liga",
  "Serie A",
  "Bundesliga",
  "Ligue 1",
  "Europa League",
  "World Cup",
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: "easeOut" as const },
});

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(heroRef);
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.from(q(".hero-eyebrow"), { y: 20, opacity: 0, duration: 0.5 })
        .from(
          q(".hero-title-line"),
          { y: 70, opacity: 0, duration: 0.9, stagger: 0.1 },
          "-=0.15"
        )
        .from(
          q(".hero-copy"),
          { y: 28, opacity: 0, duration: 0.55 },
          "-=0.5"
        )
        .from(
          q(".hero-cta"),
          { y: 22, opacity: 0, duration: 0.45, stagger: 0.1 },
          "-=0.35"
        )
        .from(
          q(".hero-stat"),
          { y: 18, opacity: 0, duration: 0.4, stagger: 0.08 },
          "-=0.25"
        )
        .from(
          q(".hero-visual"),
          { y: 50, scale: 0.96, opacity: 0, duration: 0.9 },
          "-=0.8"
        )
        .from(
          q(".hero-chip"),
          {
            scale: 0.7,
            opacity: 0,
            duration: 0.45,
            stagger: 0.12,
            ease: "back.out(1.8)",
          },
          "-=0.55"
        );

      gsap.to(q(".hero-float"), {
        y: -12,
        duration: 3.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.6,
      });
    },
    { scope: heroRef }
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F6F0] font-poppins text-slate-900">
      <Navbar />

      <div className="relative bg-[#070C09] text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
          <div className="absolute right-[-10%] top-[-10%] h-[34rem] w-[34rem] rounded-full bg-[#C8FF3D]/15 blur-[130px]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </div>

        <div
          ref={heroRef}
          className="relative mx-auto max-w-7xl px-5 sm:px-8"
        >
          <section className="grid items-center gap-14 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">
            <div className="relative z-10">
              <div className="hero-eyebrow inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF3D] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8FF3D]" />
                </span>
                The social home of football
              </div>

              <h1 className="mt-7 font-Smooch text-[2.9rem] font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
                <span className="hero-title-line block">Your ultimate</span>
                <span className="hero-title-line block text-[#C8FF3D]">
                  Football
                </span>
                <span className="hero-title-line block">community hub</span>
              </h1>

              <p className="hero-copy mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                Live match results, fan posts, polls and predictions —
                everything the modern football fan loves, in one electric
                place. Join the conversation and never watch alone again.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="hero-cta group h-auto rounded-full bg-[#C8FF3D] px-7 py-3.5 text-base font-bold text-[#07100A] hover:bg-white"
                >
                  <Link to="/signup">
                    <CirclePlus className="size-5" />
                    Join the community
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="hero-cta group h-auto rounded-full border-white/20 bg-white/[0.04] px-7 py-3.5 text-base font-semibold text-white backdrop-blur hover:border-white/40 hover:bg-white/10 hover:text-white"
                >
                  <Link to="/matches">
                    <Radio className="size-4 text-[#C8FF3D]" />
                    Explore live matches
                  </Link>
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-5 sm:gap-x-12">
                {[
                  { value: "+50", label: "Active fans" },
                  { value: "+100", label: "Posts shared" },
                  { value: "24/7", label: "Live updates" },
                ].map((stat) => (
                  <div key={stat.label} className="hero-stat">
                    <div className="font-Smooch text-3xl font-extrabold">
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/50">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual relative mx-auto w-full max-w-[520px]">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[96%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]" />
              <div className="pointer-events-none absolute inset-8 rounded-full bg-[#C8FF3D]/20 blur-[80px]" />

              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white p-2 shadow-[0_40px_120px_-30px_rgba(200,255,61,0.35)]">
                <div className="relative h-[420px] overflow-hidden rounded-[2rem] bg-white sm:h-[500px]">
                  <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full bg-[#C8FF3D]/60 blur-[2px]" />
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full text-[#0A110D]/[0.07]"
                    viewBox="0 0 400 500"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="200"
                      cy="520"
                      r="260"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <circle
                      cx="200"
                      cy="520"
                      r="150"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M0 330h400"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                  <span
                    className="pointer-events-none absolute bottom-6 left-5 font-Smooch text-8xl font-extrabold leading-none tracking-tighter text-transparent"
                    style={{ WebkitTextStroke: "2px rgba(10,17,13,0.12)" }}
                  >
                    90+
                  </span>
                  <img
                    src="/homeImage.jpg"
                    alt="Happy football fan holding a ball"
                    className="absolute bottom-0 right-0 h-[104%] w-auto max-w-none object-contain object-bottom sm:h-[108%]"
                  />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-[#07100A] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                    <Volleyball className="size-3.5 text-[#C8FF3D]" />
                    Matchday ready
                  </div>
                </div>
              </div>

              <div className="hero-chip absolute -left-2 top-8 sm:-left-8 lg:-left-12">
                <div className="hero-float rounded-2xl border border-white/10 bg-[#0B120E]/95 p-4 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
                    </span>
                    Live · 78'
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#C8FF3D] text-[10px] font-extrabold text-[#07100A]">
                      ARS
                    </span>
                    <span className="font-Smooch text-xl font-extrabold tracking-wide">
                      2<span className="mx-1.5 text-white/30">:</span>1
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-[10px] font-extrabold text-white">
                      CHE
                    </span>
                  </div>
                </div>
              </div>

              <div className="hero-chip absolute -right-2 bottom-20 sm:-right-6 sm:bottom-16 lg:-right-10">
                <div className="hero-float w-[190px] rounded-2xl border border-slate-200 bg-white/95 p-4 text-slate-900 shadow-2xl">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                    <BarChart3 className="size-3.5 text-emerald-600" />
                    Fan poll
                  </div>
                  <p className="mt-1.5 font-Smooch text-sm font-bold">
                    Who wins tonight?
                  </p>
                  <div className="mt-3 space-y-2">
                    <div>
                      <div className="flex justify-between text-[11px] font-semibold">
                        <span>Home</span>
                        <span>64%</span>
                      </div>
                      <div className="mt-1 h-1.5 rounded-full bg-slate-200">
                        <div className="h-1.5 w-[64%] rounded-full bg-emerald-500" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-semibold">
                        <span>Away</span>
                        <span>36%</span>
                      </div>
                      <div className="mt-1 h-1.5 rounded-full bg-slate-200">
                        <div className="h-1.5 w-[36%] rounded-full bg-[#0A110D]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hero-chip absolute -bottom-2 left-2 sm:bottom-0 sm:left-8">
                <div className="hero-float flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0B120E]/95 px-4 py-3 text-white shadow-2xl backdrop-blur-xl">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#C8FF3D]/15 text-[#C8FF3D]">
                    <MessageCircle className="size-4" />
                  </span>
                  <div>
                    <div className="text-xs font-bold">
                      128 fans in the match thread
                    </div>
                    <div className="text-[11px] text-white/50">
                      Talking live · right now
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="relative overflow-hidden border-y border-white/10 bg-[#C8FF3D] py-3.5 text-[#07100A]">
          <div className="flex w-max animate-marquee items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex items-center"
                aria-hidden={copy === 1}
              >
                {leagueTicker.map((league) => (
                  <span
                    key={league}
                    className="flex items-center gap-6 px-6 text-xs font-extrabold uppercase tracking-[0.28em] sm:text-sm"
                  >
                    {league}
                    <Star className="size-3.5 fill-[#07100A]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section
        id="features"
        className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-slate-600">
              <Sparkles className="size-3.5 text-emerald-600" />
              What you get
            </span>
            <h2 className="mt-5 font-Smooch text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
              More than a scoreboard.
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-2 font-Smooch text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              <span>Built for the</span>
              <Typewriter
                text={[
                  "rivalry",
                  "drama",
                  "community",
                  "90+ minutes",
                  "loud opinions",
                ]}
                speed={70}
                waitTime={1500}
                deleteSpeed={40}
                cursorChar="_"
                className="text-emerald-600"
              />
            </div>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-slate-500 lg:text-right">
            From the first whistle to the final debate — live scores, fan
            posts, polls and predictions, built into one fast and beautiful
            hub.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <motion.div {...reveal(0)} className="md:col-span-2">
            <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0A110D] p-6 text-white shadow-[0_20px_60px_-30px_rgba(10,17,13,0.7)] transition-all duration-300 hover:-translate-y-1.5 sm:p-7">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#C8FF3D]/20 blur-3xl" />
              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#C8FF3D] text-[#07100A]">
                    <Radio className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-Smooch text-2xl font-bold">
                      Live scores
                    </h3>
                    <p className="text-sm text-white/50">
                      Every league. Every minute.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-red-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
                  Live
                </span>
              </div>

              <p className="relative mt-4 max-w-lg text-[15px] leading-relaxed text-white/60">
                Real-time results, goals, cards and match stats from all major
                leagues — pushed to your screen the second they happen.
              </p>

              <div className="relative mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  <span>Premier League · Matchday 21</span>
                  <span className="flex items-center gap-1.5 text-[#C8FF3D]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C8FF3D]" />
                    78'
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#C8FF3D] text-[11px] font-extrabold text-[#07100A]">
                      ARS
                    </span>
                    <span className="hidden font-Smooch text-lg font-bold sm:inline">
                      Arsenal
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/[0.06] px-4 py-1.5 font-Smooch text-2xl font-extrabold tracking-wider">
                    2<span className="mx-1 text-white/30">-</span>1
                  </div>
                  <div className="flex flex-row-reverse items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-[11px] font-extrabold text-white">
                      CHE
                    </span>
                    <span className="hidden font-Smooch text-lg font-bold sm:inline">
                      Chelsea
                    </span>
                  </div>
                </div>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-emerald-400 to-[#C8FF3D]" />
                </div>
                <div className="mt-3 flex justify-between text-[11px] text-white/40">
                  <span>Possession 58%</span>
                  <span>Shots 14 · 9</span>
                </div>
              </div>

              <Link
                to="/matches"
                className="relative mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-[#C8FF3D] transition-colors hover:text-white"
              >
                Open match center
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          <motion.div {...reveal(0.08)}>
            <div className="group flex h-full flex-col rounded-[1.75rem] border border-emerald-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-28px_rgba(5,46,22,0.35)] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <BarChart3 className="size-5" />
                </span>
                <h3 className="font-Smooch text-2xl font-bold">
                  Polls & predictions
                </h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-500">
                Settle the debates. Vote on live polls and predict every
                scoreline.
              </p>
              <div className="mt-5 flex-1">
                <DerbyPoll />
              </div>
            </div>
          </motion.div>

          <motion.div {...reveal(0.16)}>
            <div className="group flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-200 hover:shadow-[0_24px_60px_-28px_rgba(5,46,22,0.3)] sm:p-7">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-50 text-sky-600 transition-transform duration-300 group-hover:rotate-6">
                <Tv className="size-5" />
              </span>
              <h3 className="mt-4 font-Smooch text-2xl font-bold">
                Streams & previews
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-500">
                Verified links, lineups and tactical previews for every big
                fixture.
              </p>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {["Lineups", "Previews", "Highlights"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div {...reveal(0.08)} className="md:col-span-2">
            <div className="group flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-28px_rgba(5,46,22,0.3)] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700 transition-transform duration-300 group-hover:-rotate-6">
                  <Users className="size-5" />
                </span>
                <div>
                  <h3 className="font-Smooch text-2xl font-bold">
                    Community posts
                  </h3>
                  <p className="text-sm text-slate-500">
                    Share takes, memes and match reactions.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <FeedItem
                  initials="A"
                  color="bg-emerald-600"
                  name="Aya"
                  handle="@aya_10"
                  time="2m"
                  text="That counter-attack was unreal. Still buzzing!"
                  likes={87}
                  replies={32}
                />
                <FeedItem
                  initials="+"
                  color="bg-[#0A110D]"
                  name="You"
                  handle="@newfan"
                  time="now"
                  text="Drop your hottest take — the fan zone is waiting."
                  likes={0}
                  replies={0}
                  prompt
                />
              </div>

              <Link
                to="/posts"
                className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-emerald-700 transition-colors hover:text-slate-900"
              >
                Open the fan feed
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>

          <motion.div {...reveal(0.16)}>
            <div className="group flex h-full flex-col rounded-[1.75rem] border border-[#C8FF3D]/60 bg-[#EAF8D8] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-28px_rgba(5,46,22,0.3)] sm:p-7">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D] transition-transform duration-300 group-hover:rotate-6">
                <Trophy className="size-5" />
              </span>
              <h3 className="mt-4 font-Smooch text-2xl font-bold">
                Fantasy league
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                Draft your dream XI and score points from real matchdays.
              </p>
              <div className="mt-auto space-y-1.5 pt-5">
                {[
                  { rank: "1", name: "You", pts: 248, highlight: true },
                  { rank: "2", name: "Sara", pts: 231 },
                  { rank: "3", name: "Omar", pts: 219 },
                ].map((row) => (
                  <div
                    key={row.rank}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold",
                      row.highlight
                        ? "bg-[#0A110D] text-white"
                        : "bg-white/70 text-slate-700"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          "grid h-5 w-5 place-items-center rounded-full text-[10px] font-extrabold",
                          row.highlight
                            ? "bg-[#C8FF3D] text-[#07100A]"
                            : "bg-white text-slate-500"
                        )}
                      >
                        {row.rank}
                      </span>
                      {row.name}
                    </span>
                    <span>{row.pts} pts</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div {...reveal(0.24)}>
            <div className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-emerald-900/40 bg-gradient-to-br from-[#123B24] via-[#0A1B11] to-[#070C09] p-6 text-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_-28px_rgba(5,46,22,0.55)] sm:p-7">
              <div className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-40 rounded-full bg-[#C8FF3D]/15 blur-3xl" />
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#C8FF3D] text-[#07100A] transition-transform duration-300 group-hover:rotate-6">
                <BotMessageSquare className="size-5" />
              </span>
              <h3 className="mt-4 font-Smooch text-2xl font-bold">
                Football AI
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">
                Ask anything — form guides, tactics and bold predictions.
              </p>
              <div className="relative mt-auto pt-5">
                <div className="rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.07] p-3 text-xs leading-relaxed text-white/80">
                  Who's the best captain pick this week?
                </div>
                <Link
                  to="/footballAi"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#C8FF3D] transition-colors hover:text-white"
                >
                  Ask the AI
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm text-slate-500">
          <span className="font-semibold text-slate-700">
            Also in the locker room:
          </span>
          {[
            "Fan group chats",
            "24/7 support",
            "Fast & reliable updates",
            "Team & player pages",
          ].map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section
        id="fan-zone"
        className="relative overflow-hidden rounded-t-[2.5rem] bg-[#070C09] py-20 text-white lg:py-24"
      >
        <div className="pointer-events-none absolute left-1/3 top-0 h-72 w-72 rounded-full bg-[#C8FF3D]/10 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8FF3D]">
                <Sparkles className="size-3.5" />
                The fan zone
              </span>
              <h2 className="mt-5 font-Smooch text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
                Where the matchday{" "}
                <span className="text-[#C8FF3D]">lives on.</span>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-white/55">
              From the first whistle to the final debate — snapshots from a
              community that eats, sleeps and breathes football.
            </p>
          </div>

          <div className="mt-10">
            <CardCarousel
              images={images}
              autoplayDelay={2200}
              showPagination
              showNavigation
            />
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="overflow-hidden rounded-[2.25rem] border border-slate-200 bg-white p-2 shadow-[0_30px_80px_-40px_rgba(5,46,22,0.4)]">
              <img
                src="/carouselImage3.jpg"
                alt="Match ball on a stadium pitch"
                className="h-[380px] w-full rounded-[1.9rem] object-cover sm:h-[440px]"
              />
            </div>
            <img
              src="/carouselImage2.jpg"
              alt="Fan playing football at the beach"
              className="absolute -bottom-8 -right-2 hidden h-48 w-36 rotate-3 rounded-2xl border-4 border-[#F4F6F0] object-cover shadow-xl sm:block lg:-right-8 lg:h-56 lg:w-44"
            />
            <div className="absolute left-4 top-4 flex items-center gap-3 rounded-2xl bg-[#0A110D]/90 px-4 py-3 text-white shadow-xl backdrop-blur lg:-left-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF3D] opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C8FF3D]" />
              </span>
              <span className="text-xs font-bold">
                50+ fans online right now
              </span>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-slate-600">
              <Star className="size-3.5 text-emerald-600" />
              About us
            </span>
            <h2 className="mt-5 font-Smooch text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              Built by fans, for the{" "}
              <span className="text-emerald-600">90+ minutes.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Football Hub is where the final whistle is only the beginning.
              Follow live scores as they happen, argue over every decision,
              call the results before kickoff, and find your people — wherever
              you watch the game.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Real-time scores & stats",
                "A loud global fan community",
                "Polls, predictions & leaderboards",
                "News, previews & match talk",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-semibold text-slate-700"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                    <Check className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Button
                asChild
                className="group h-auto rounded-full bg-[#0A110D] px-7 py-3.5 text-base font-bold text-white hover:bg-emerald-600"
              >
                <Link to="/signup">
                  <CirclePlus className="size-5" />
                  Join the community
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <a
                href="#features"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 transition-colors hover:text-emerald-600"
              >
                See what's inside
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-[#0A110D] text-white shadow-[0_40px_100px_-40px_rgba(10,17,13,0.8)]">
            <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-emerald-500/25 blur-[90px]" />
            <div className="pointer-events-none absolute bottom-0 right-1/3 h-52 w-52 rounded-full bg-[#C8FF3D]/10 blur-[80px]" />

            <div className="relative grid md:grid-cols-[1fr_240px]">
              <div className="p-8 sm:p-10 lg:p-14">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8FF3D]">
                  <Sparkles className="size-3.5" />
                  Matchday pass
                </span>
                <h2 className="mt-6 max-w-xl font-Smooch text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
                  Your seat is{" "}
                  <span className="text-[#C8FF3D]">waiting.</span>
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg">
                  Join a community of fans who live for the 90+ minutes. No
                  tickets, no gatekeeping — just football, opinions and the
                  people who get it.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    className="group h-auto rounded-full bg-[#C8FF3D] px-7 py-3.5 text-base font-bold text-[#07100A] hover:bg-white"
                  >
                    <Link to="/signup">
                      Claim your pass
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="h-auto rounded-full border-white/20 bg-transparent px-7 py-3.5 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                  >
                    <Link to="/matches">Browse matches</Link>
                  </Button>
                </div>
              </div>

              <div className="relative flex flex-col justify-between gap-5 border-t-2 border-dashed border-[#07100A]/25 bg-[#C8FF3D] p-6 text-[#07100A] sm:p-8 md:border-l-2 md:border-t-0">
                <span className="absolute -left-4 -top-4 hidden h-8 w-8 rounded-full bg-[#F4F6F0] md:block" />
                <span className="absolute -bottom-4 -left-4 hidden h-8 w-8 rounded-full bg-[#F4F6F0] md:block" />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.3em]">
                      Admit one
                    </span>
                    <Volleyball className="size-5" />
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <span className="font-Smooch text-5xl font-extrabold leading-none">
                      90+
                    </span>
                    <span className="text-[10px] font-bold uppercase leading-tight tracking-widest">
                      Minutes
                      <br />
                      of pure
                      <br />
                      football
                    </span>
                  </div>
                </div>

                <div>
                  <div
                    className="flex h-12 items-end gap-[3px]"
                    aria-hidden="true"
                  >
                    {[3, 1, 2, 1, 4, 2, 1, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2].map(
                      (w, i) => (
                        <span
                          key={i}
                          className="block bg-[#07100A]"
                          style={{
                            width: `${w}px`,
                            height: `${70 + ((i * 13) % 30)}%`,
                          }}
                        />
                      )
                    )}
                  </div>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em]">
                    Row: Fan · Seat: 12 · Kick-off: Now
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-200">
        <Footer
          brandName="Football hub"
          socialLinks={[
            {
              icon: <Twitter className="h-5 w-5" />,
              href: "https://twitter.com",
              label: "Twitter",
            },
            {
              icon: <Github className="h-5 w-5" />,
              href: "https://github.com",
              label: "GitHub",
            },
          ]}
          mainLinks={[
            { href: "#features", label: "Features" },
            { href: "#fan-zone", label: "Fan zone" },
            { href: "/posts", label: "Posts" },
            { href: "/footballAi", label: "Football AI" },
          ]}
          legalLinks={[
            { href: "/login", label: "Log in" },
            { href: "/signup", label: "Sign up" },
          ]}
          copyright={{
            text: "© 2026 Football Hub",
            license: "Made for the love of the game",
          }}
        />
      </div>
    </div>
  );
}

const pollOptions = [
  { id: "home", label: "Gunners win", votes: 412 },
  { id: "draw", label: "Honours even", votes: 168 },
  { id: "away", label: "Red Devils win", votes: 284 },
];

function DerbyPoll() {
  const [voted, setVoted] = useState<string | null>(null);
  const total =
    pollOptions.reduce((sum, option) => sum + option.votes, 0) +
    (voted ? 1 : 0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-Smooch text-sm font-bold text-slate-900">
          Who takes the derby?
        </p>
        <span className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
          <Clock3 className="size-3" />
          2h left
        </span>
      </div>

      <div className="mt-3 space-y-2">
        {pollOptions.map((option) => {
          const votes = option.votes + (voted === option.id ? 1 : 0);
          const percent = Math.round((votes / total) * 100);
          const isVoted = voted === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setVoted(option.id)}
              aria-pressed={isVoted}
              className={cn(
                "relative block w-full overflow-hidden rounded-xl border bg-white px-3 py-2 text-left text-xs font-semibold text-slate-700 transition-all hover:border-emerald-300",
                isVoted
                  ? "border-emerald-500 ring-2 ring-emerald-500/20"
                  : "border-slate-200"
              )}
            >
              <span
                className={cn(
                  "absolute inset-y-0 left-0 rounded-r-xl transition-all duration-500",
                  isVoted ? "bg-emerald-500/25" : "bg-emerald-500/10"
                )}
                style={{ width: `${percent}%` }}
              />
              <span className="relative flex items-center justify-between gap-2">
                <span>{option.label}</span>
                <span
                  className={cn(
                    "tabular-nums",
                    isVoted ? "text-emerald-700" : "text-slate-500"
                  )}
                >
                  {percent}%
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-[11px] text-slate-400">
        {voted
          ? "Vote counted — you can change it anytime."
          : `${total.toLocaleString()} votes · tap to vote`}
      </p>
    </div>
  );
}

function FeedItem({
  initials,
  color,
  name,
  handle,
  time,
  text,
  likes,
  replies,
  prompt = false,
}: {
  initials: string;
  color: string;
  name: string;
  handle: string;
  time: string;
  text: string;
  likes: number;
  replies: number;
  prompt?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-2xl border p-4",
        prompt
          ? "border-dashed border-emerald-300 bg-emerald-50/50"
          : "border-slate-100 bg-slate-50/70"
      )}
    >
      <span
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold text-white",
          color
        )}
      >
        {initials}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-1.5 text-xs">
          <span className="font-bold text-slate-900">{name}</span>
          <span className="text-slate-400">
            {handle} · {time}
          </span>
        </div>
        <p className="mt-1 text-sm text-slate-700">{text}</p>
        {!prompt && (
          <div className="mt-2.5 flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Heart className="size-3.5" />
              {likes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="size-3.5" />
              {replies}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
