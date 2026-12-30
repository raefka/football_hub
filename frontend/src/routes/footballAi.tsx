import Friends from "@/components/shared/Friends";
import Navbar from "@/components/shared/Navbar";
import { Button } from "@/components/ui/button";
import { useAiMutation } from "@/hooks/PostHook";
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
  Send,
  Sparkles,
  Star,
  User,
  UserPen,
  Volleyball,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/footballAi")({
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
  "Ask the game",
  "Tactical takes",
  "Player insights",
  "Score predictions",
  "Football AI",
  "Know the game",
];

const quickPrompts = [
  "Who's the best pick for tonight's derby?",
  "Explain a high press in simple terms",
  "Predict the scoreline for the weekend",
  "Best formation against a low block",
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
          const isActive = item.to === "/footballAi";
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

function RouteComponent() {
  const [messages, setMessages] = useState<
    { role: "user" | "ai"; text: string }[]
  >([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const mutation = useAiMutation({ setMessages });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, mutation.isPending]);

  const sendPrompt = (text: string) => {
    const prompt = text.trim();
    if (!prompt) return;
    setMessages((prev) => [...prev, { role: "user", text: prompt }]);
    mutation.mutate(prompt);
    setInput("");
  };

  const handleSend = () => {
    sendPrompt(input);
  };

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
                Football AI · matchday co-pilot
              </div>

              <h1 className="mt-6 font-Smooch text-[2.7rem] font-extrabold leading-[0.98] tracking-tight sm:text-5xl xl:text-6xl">
                Ask anything about{" "}
                <span className="text-[#C8FF3D]">the beautiful game.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65">
                Tactics, form, line-ups and predictions — talk it through with
                Football AI and get a straight answer before kick-off.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Tactical breakdowns", "Player insights", "Score predictions"].map(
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
                      <BotMessageSquare className="size-4" />
                    </span>
                    <div>
                      <p className="font-Smooch text-lg font-bold leading-none">
                        Football AI
                      </p>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                        Live from the dugout
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Ready
                  </span>
                </div>

                <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0B120E]/90 p-4 shadow-2xl">
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#C8FF3D] px-3.5 py-2.5 text-sm font-semibold leading-relaxed text-[#07100A]">
                    Who takes the derby tonight?
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/10 text-[#C8FF3D]">
                      <BotMessageSquare className="size-4" />
                    </span>
                    <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm leading-relaxed text-white/75">
                      The home side's high press has been sharp all month — I'd
                      back them to edge a tight one.
                    </div>
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-white/45">
                  <Check className="size-3.5 text-[#C8FF3D]" />
                  Built for matchday questions, big and small.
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
            const isActive = item.to === "/footballAi";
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
                  <Zap className="size-5" />
                </span>
                <p className="relative mt-3 font-Smooch text-xl font-bold leading-tight">
                  Think it, ask it.
                </p>
                <p className="relative mt-1.5 text-sm leading-relaxed text-white/60">
                  No question is too small. Get a quick read before the whistle
                  blows.
                </p>
              </div>
            </div>
          </aside>

          <main className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4 px-1">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  The dugout
                </span>
                <h2 className="mt-2 font-Smooch text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Football AI chat
                </h2>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-500 sm:inline-flex">
                <BotMessageSquare className="size-3.5 text-emerald-600" />
                Ask anything
              </span>
            </div>

            <div className="flex h-[560px] max-h-[72vh] flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D]">
                    <BotMessageSquare className="size-5" />
                    <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                  </span>
                  <div>
                    <p className="font-Smooch text-xl font-bold leading-tight">
                      Football AI
                    </p>
                    <p className="text-xs font-semibold text-slate-400">
                      {mutation.isPending
                        ? "Reading the game..."
                        : "Online and ready"}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  AI
                </span>
              </div>

              <div className="flex-1 overflow-y-auto bg-slate-50/60 px-4 py-5 sm:px-6">
                {messages.length === 0 && !mutation.isPending ? (
                  <div className="flex h-full flex-col items-center justify-center px-2 py-8 text-center">
                    <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D] shadow-[0_24px_60px_-30px_rgba(10,17,13,0.8)]">
                      <span className="absolute inset-0 animate-ping rounded-2xl bg-[#C8FF3D]/15" />
                      <BotMessageSquare className="relative size-7" />
                    </span>
                    <h3 className="mt-4 font-Smooch text-2xl font-bold">
                      Ask Football AI anything
                    </h3>
                    <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-slate-500">
                      Tactics, form, line-ups or predictions — start with a
                      question below or type your own.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      {quickPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => sendPrompt(prompt)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-emerald-200 hover:bg-[#EAF8D8] hover:text-emerald-700"
                        >
                          <Sparkles className="size-3.5 text-emerald-600" />
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {messages.map((m, i) => (
                      <div
                        key={i}
                        className={
                          m.role === "user"
                            ? "flex items-start justify-end gap-2.5"
                            : "flex items-start gap-2.5"
                        }
                      >
                        {m.role === "ai" && (
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#EAF8D8] text-emerald-700">
                            <BotMessageSquare className="size-4" />
                          </span>
                        )}
                        <div
                          className={
                            m.role === "user"
                              ? "max-w-[82%] whitespace-pre-line rounded-2xl rounded-br-md bg-[#0A110D] px-4 py-3 text-[15px] leading-relaxed text-white shadow-[0_16px_40px_-28px_rgba(10,17,13,0.9)]"
                              : "max-w-[82%] whitespace-pre-line rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-[15px] leading-relaxed text-slate-700 shadow-[0_16px_40px_-32px_rgba(5,46,22,0.35)]"
                          }
                        >
                          {m.text}
                        </div>
                        {m.role === "user" && (
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#C8FF3D] text-[#07100A]">
                            <User className="size-4" />
                          </span>
                        )}
                      </div>
                    ))}

                    {mutation.isPending && (
                      <div className="flex items-start gap-2.5">
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#EAF8D8] text-emerald-700">
                          <BotMessageSquare className="size-4" />
                        </span>
                        <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-500">
                          <Loader2 className="size-4 animate-spin text-emerald-600" />
                          AI is thinking...
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2.5 border-t border-slate-100 bg-white p-4 sm:p-5"
              >
                <div className="relative flex-1">
                  <Sparkles className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Football AI..."
                    className="h-12 w-full rounded-full border border-slate-200 bg-slate-50/60 pl-11 pr-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-emerald-500/15"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={mutation.isPending || !input.trim()}
                  className="h-12 shrink-0 rounded-full bg-[#C8FF3D] px-5 text-sm font-bold text-[#07100A] hover:bg-[#0A110D] hover:text-white disabled:opacity-50"
                >
                  {mutation.isPending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4" />
                  )}
                  <span className="hidden sm:inline">
                    {mutation.isPending ? "Thinking..." : "Send"}
                  </span>
                </Button>
              </form>
            </div>
          </main>

          <aside className="hidden flex-col gap-5 xl:flex">
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-700">
                <Sparkles className="size-3" />
                Try asking
              </span>
              <h3 className="mt-4 font-Smooch text-2xl font-bold leading-tight">
                Quick prompts
              </h3>
              <div className="mt-4 flex flex-col gap-2">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendPrompt(prompt)}
                    className="group flex items-start gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/60 px-3.5 py-3 text-left text-sm font-semibold text-slate-600 transition-colors hover:border-emerald-200 hover:bg-[#EAF8D8] hover:text-emerald-800"
                  >
                    <Sparkles className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                    <span>{prompt}</span>
                  </button>
                ))}
              </div>
            </div>

            <Friends />

            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#C8FF3D]/60 bg-[#EAF8D8] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D]">
                <MessageCircle className="size-5" />
              </span>
              <h3 className="mt-4 font-Smooch text-2xl font-bold">
                Got a hotter take?
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                Take the AI's answer to the stands and see what the fans think.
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
          </aside>
        </div>
      </div>
    </div>
  );
}
