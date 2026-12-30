import AddPoll from "@/components/shared/AddPoll";
import Friends from "@/components/shared/Friends";
import Navbar from "@/components/shared/Navbar";
import PollCard from "@/components/shared/PollCard";
import PollCardSkeleton from "@/components/shared/PollSkeleton";
import UserInfo from "@/components/shared/UserInfo";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePolls, useVotes } from "@/hooks/PollHook";
import { isAuthenticated } from "@/lib/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  BotMessageSquare,
  ChartBar,
  Check,
  Loader2,
  MessageCircle,
  MessagesSquare,
  Sparkles,
  Star,
  Trophy,
  UserPen,
  Users,
  Volleyball,
} from "lucide-react";
import InfiniteScroll from "react-infinite-scroll-component";
import type { ReactNode } from "react";

export const Route = createFileRoute("/polls")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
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
  "Have your say",
  "Back your pick",
  "Settle the debate",
  "Predict the scoreline",
  "Fan votes live",
  "Bragging rights",
];

const demoResults = [
  { label: "Home win", pct: 64 },
  { label: "Draw", pct: 22 },
  { label: "Away win", pct: 14 },
];

function HubNav() {
  return (
    <nav className="rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-[0_24px_60px_-48px_rgba(5,46,22,0.3)]">
      <p className="px-2.5 pb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
        Explore the hub
      </p>
      <div className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.to === "/polls";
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

function EmptyPolls({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-[1.75rem] border border-dashed border-slate-300 bg-white/70 px-6 py-14 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700">
        {icon}
      </span>
      <h3 className="mt-4 font-Smooch text-2xl font-bold">{title}</h3>
      <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-slate-500">
        {description}
      </p>
    </div>
  );
}

function RouteComponent() {
  const { data, fetchNextPage, hasNextPage } = usePolls();
  const polls = data?.pages.flatMap((page) => page.polls) || [];
  const { VotesData, fetchNextVotesPage, hasMoreVotes } = useVotes();
  const votes = VotesData?.pages.flatMap((page) => page.polls) || [];

  if (!data || !VotesData) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F4F6F0] font-poppins text-slate-900">
        <Navbar />
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-20 text-center">
          <div className="relative grid h-20 w-20 place-items-center rounded-[1.75rem] bg-[#0A110D] text-[#C8FF3D] shadow-[0_30px_80px_-40px_rgba(10,17,13,0.8)]">
            <span className="absolute inset-0 animate-ping rounded-[1.75rem] bg-[#C8FF3D]/20" />
            <Loader2 className="relative size-8 animate-spin" />
          </div>
          <div>
            <p className="font-Smooch text-2xl font-extrabold tracking-tight">
              Opening the ballot box
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              Loading the latest fan polls...
            </p>
          </div>
        </div>
      </div>
    );
  }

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
                Fan polls · have your say
              </div>

              <h1 className="mt-6 font-Smooch text-[2.7rem] font-extrabold leading-[0.98] tracking-tight sm:text-5xl xl:text-6xl">
                Every debate,{" "}
                <span className="text-[#C8FF3D]">settled by the fans.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65">
                Back your pick, predict the result and see where the stands
                stand. Launch a poll in seconds or vote on the hottest
                questions in football.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Live fan votes", "Predict the scoreline", "Bragging rights"].map(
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
                      <ChartBar className="size-4" />
                    </span>
                    <div>
                      <p className="font-Smooch text-lg font-bold leading-none">
                        Matchday poll
                      </p>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                        Live from the stands
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Open
                  </span>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B120E]/90 p-4 shadow-2xl">
                  <p className="font-Smooch text-lg font-bold">
                    Who takes the derby tonight?
                  </p>
                  <div className="mt-4 space-y-3">
                    {demoResults.map((result, index) => (
                      <div key={result.label}>
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-white/75">{result.label}</span>
                          <span
                            className={
                              index === 0 ? "text-[#C8FF3D]" : "text-white/50"
                            }
                          >
                            {result.pct}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            className={
                              index === 0
                                ? "h-full rounded-full bg-gradient-to-r from-emerald-400 to-[#C8FF3D]"
                                : "h-full rounded-full bg-white/30"
                            }
                            style={{ width: `${result.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] font-semibold text-white/45">
                    <Users className="size-3.5 text-[#C8FF3D]" />
                    1,284 votes cast · Poll still open
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-white/45">
                  <Check className="size-3.5 text-[#C8FF3D]" />
                  One vote each. Results land when the poll closes.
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
            const isActive = item.to === "/polls";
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
                    isActive ? "size-3.5 text-[#C8FF3D]" : "size-3.5 text-slate-400"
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
              <HubNav />
              <div className="relative overflow-hidden rounded-[1.75rem] bg-[#0A110D] p-5 text-white shadow-[0_24px_60px_-40px_rgba(10,17,13,0.8)]">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C8FF3D]/20 blur-2xl" />
                <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-[#C8FF3D] text-[#07100A]">
                  <Trophy className="size-5" />
                </span>
                <p className="relative mt-3 font-Smooch text-xl font-bold leading-tight">
                  Every vote counts.
                </p>
                <p className="relative mt-1.5 text-sm leading-relaxed text-white/60">
                  Back your pick and let the results settle the debate.
                </p>
              </div>
            </div>
          </aside>

          <main className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4 px-1">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  The ballot box
                </span>
                <h2 className="mt-2 font-Smooch text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Have your say
                </h2>
              </div>
              <AddPoll />
            </div>

            <Tabs defaultValue="Existing polls" className="w-full">
              <TabsList className="inline-flex h-auto items-center justify-start gap-1 rounded-full border border-slate-200 bg-white p-1.5 shadow-[0_24px_60px_-48px_rgba(5,46,22,0.3)]">
                <TabsTrigger
                  value="Existing polls"
                  className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500 data-[state=active]:bg-[#0A110D] data-[state=active]:text-white data-[state=active]:shadow-none"
                >
                  Existing polls
                </TabsTrigger>
                <TabsTrigger
                  value="Finished polls"
                  className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500 data-[state=active]:bg-[#0A110D] data-[state=active]:text-white data-[state=active]:shadow-none"
                >
                  Finished polls
                </TabsTrigger>
              </TabsList>

              <TabsContent value="Existing polls" className="mt-5">
                {polls.length === 0 ? (
                  <EmptyPolls
                    title="No polls on the board yet"
                    description="Start the debate — launch the first poll and see how the stands vote."
                    icon={<ChartBar className="size-6" />}
                  />
                ) : (
                  <InfiniteScroll
                    dataLength={polls.length}
                    next={() => fetchNextPage()}
                    hasMore={Boolean(hasNextPage)}
                    loader={<PollCardSkeleton />}
                    endMessage={
                      <p className="flex items-center justify-center gap-2 py-6 text-center text-sm font-semibold text-slate-400">
                        <Check className="size-4 text-emerald-600" />
                        You've seen every poll — nothing more to load.
                      </p>
                    }
                  >
                    <div className="flex w-full flex-col gap-5">
                      {polls.map((poll) => (
                        <PollCard key={poll.id} {...poll} />
                      ))}
                    </div>
                  </InfiniteScroll>
                )}
              </TabsContent>

              <TabsContent value="Finished polls" className="mt-5">
                {votes.length === 0 ? (
                  <EmptyPolls
                    title="No finished polls yet"
                    description="Active polls land here with full results once they're closed."
                    icon={<Trophy className="size-6" />}
                  />
                ) : (
                  <InfiniteScroll
                    dataLength={votes.length}
                    next={() => fetchNextVotesPage()}
                    hasMore={Boolean(hasMoreVotes)}
                    loader={<PollCardSkeleton />}
                    endMessage={
                      <p className="flex items-center justify-center gap-2 py-6 text-center text-sm font-semibold text-slate-400">
                        <Check className="size-4 text-emerald-600" />
                        You've seen every result — nothing more to load.
                      </p>
                    }
                  >
                    <div className="flex w-full flex-col gap-5">
                      {votes.map((vote) => (
                        <PollCard key={vote.id} {...vote} />
                      ))}
                    </div>
                  </InfiniteScroll>
                )}
              </TabsContent>
            </Tabs>
          </main>

          <aside className="hidden flex-col gap-5 xl:flex">
            <UserInfo />
            <Friends />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#C8FF3D]/60 bg-[#EAF8D8] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D]">
                <MessageCircle className="size-5" />
              </span>
              <h3 className="mt-4 font-Smooch text-2xl font-bold">
                Got a hotter take?
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                Polls are just the start. Share your full opinion with the fan
                zone.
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
              <Sparkles className="pointer-events-none absolute -bottom-3 -right-3 size-20 text-emerald-600/10" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
