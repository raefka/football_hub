import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/shared/Navbar";
import AdminTabs from "@/components/shared/AdminTabs";
import {
  GrowthAreaChart,
  MonthlyBars,
  RoleDonut,
  Sparkline,
  StatusBars,
  VerificationCard,
} from "@/components/shared/AdminCharts";
import { useUser, useUsersInfo } from "@/hooks/UserHook";
import { usePosts } from "@/hooks/PostHook";
import { isAuthenticated } from "@/lib/utils";
import { UserStore } from "../../stores/UserStore";
import { motion } from "framer-motion";
import {
  Activity,
  Check,
  Loader2,
  ShieldCheck,
  ShieldHalf,
  Sparkles,
  TrendingUp,
  Users,
  UserPlus,
} from "lucide-react";
import type { ReactNode } from "react";

export const Route = createFileRoute("/admin")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
});

function buildSignupSeries(users: { created_At: string }[]) {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const counts = Array.from({ length: 6 }, () => 0);

  users.forEach((u) => {
    const created = new Date(u.created_At);
    if (Number.isNaN(created.getTime())) return;
    const diff =
      (created.getFullYear() - start.getFullYear()) * 12 +
      (created.getMonth() - start.getMonth());
    if (diff >= 0 && diff < 6) counts[diff] += 1;
  });

  return counts;
}

function StatCard({
  label,
  value,
  hint,
  icon,
  sparkline,
  featured = false,
}: {
  label: string;
  value: number | string;
  hint: string;
  icon: ReactNode;
  sparkline?: number[];
  featured?: boolean;
}) {
  return (
    <div
      className={
        featured
          ? "relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0A110D] p-5 text-white shadow-[0_28px_70px_-40px_rgba(7,16,10,0.8)]"
          : "rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]"
      }
    >
      {featured && (
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C8FF3D]/20 blur-2xl" />
      )}
      <div className="relative flex items-start justify-between gap-3">
        <span
          className={
            featured
              ? "grid h-10 w-10 place-items-center rounded-2xl bg-[#C8FF3D] text-[#07100A]"
              : "grid h-10 w-10 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700"
          }
        >
          {icon}
        </span>
        {sparkline && (
          <Sparkline
            values={sparkline}
            className={featured ? "opacity-90" : ""}
          />
        )}
      </div>
      <p
        className={
          featured
            ? "relative mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8FF3D]"
            : "mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400"
        }
      >
        {label}
      </p>
      <p className="relative mt-1 font-Smooch text-4xl font-extrabold leading-none tracking-tight">
        {value}
      </p>
      <p
        className={
          featured
            ? "relative mt-2 text-sm leading-relaxed text-white/55"
            : "mt-2 text-sm leading-relaxed text-slate-500"
        }
      >
        {hint}
      </p>
    </div>
  );
}

function ChartCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={
        "rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)] sm:p-6" +
        (className ? ` ${className}` : "")
      }
    >
      {children}
    </div>
  );
}

function RouteComponent() {
  const { currentUser } = UserStore();
  const { data, isLoading, isError } = useUsersInfo();
  const { data: usersList, isLoading: usersLoading, error: usersError } = useUser();
  const { postsData, postsLoading } = usePosts(1);

  const fullName =
    [currentUser?.firstName, currentUser?.lastName].filter(Boolean).join(" ") ||
    "Administrator";

  if (isLoading || usersLoading) {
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
              Loading the command centre
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              Crunching the numbers behind the hub...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isError || usersError) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F4F6F0] font-poppins text-slate-900">
        <Navbar />
        <div className="flex flex-1 items-center justify-center px-6 py-20">
          <div className="rounded-[1.75rem] border border-red-100 bg-white px-8 py-10 text-center shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]">
            <h2 className="font-Smooch text-2xl font-bold text-red-500">
              Error loading data
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              We couldn't reach the admin analytics. Please refresh and try
              again.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const users = usersList ?? [];
  const members = data?.users ?? 0;
  const admins = data?.admins ?? 0;
  const newUsers = data?.usersLastMonth ?? 0;
  const totalAccounts = members + admins;
  const signupSeries = buildSignupSeries(users);

  const posts = postsData?.posts ?? [];
  const statusCounts = posts.reduce(
    (acc, post) => {
      if (post.status === "pending") acc.pending += 1;
      else if (post.status === "accepted") acc.accepted += 1;
      else acc.refused += 1;
      return acc;
    },
    { pending: 0, accepted: 0, refused: 0 }
  );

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

        <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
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
                Admin command centre
              </div>

              <h1 className="mt-5 font-Smooch text-[2.5rem] font-extrabold leading-[0.98] tracking-tight sm:text-5xl xl:text-[3.4rem]">
                Keep the fan zone{" "}
                <span className="text-[#C8FF3D]">in top shape.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
                Track community growth, manage roles and moderate posts from one
                clean dashboard. Every number below is live from your hub.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["Live analytics", "User management", "Post moderation"].map(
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
                  <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8FF3D]">
                    <Sparkles className="size-3" />
                    Platform pulse
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Healthy
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {[
                    { label: "Accounts", value: totalAccounts },
                    { label: "Members", value: members },
                    { label: "New", value: newUsers },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/10 bg-[#0B120E]/90 p-3 text-center"
                    >
                      <p className="font-Smooch text-2xl font-extrabold leading-none">
                        {item.value}
                      </p>
                      <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0B120E]/90 p-3.5">
                  <img
                    src={currentUser?.image || "/loginimage.jpg"}
                    alt={fullName}
                    className="size-10 rounded-full object-cover ring-2 ring-[#C8FF3D]/40"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-Smooch text-base font-bold leading-tight">
                      {fullName}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
                      {currentUser?.role || "admin"} · signed in
                    </p>
                  </div>
                  <ShieldCheck className="ml-auto size-5 text-[#C8FF3D]" />
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-white/45">
                  <Check className="size-3.5 text-[#C8FF3D]" />
                  You have full access to users, roles and post moderation.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-12">
        <div className="flex flex-col gap-6">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              featured
              label="Total accounts"
              value={totalAccounts}
              hint="Every fan with a seat in the stands"
              icon={<Users className="size-5" />}
              sparkline={signupSeries}
            />
            <StatCard
              label="Members"
              value={members}
              hint="Standard fan accounts"
              icon={<ShieldHalf className="size-5" />}
              sparkline={signupSeries}
            />
            <StatCard
              label="Admins"
              value={admins}
              hint="Trusted hub moderators"
              icon={<ShieldCheck className="size-5" />}
            />
            <StatCard
              label="New this month"
              value={newUsers}
              hint="Fans who joined in the last 30 days"
              icon={<UserPlus className="size-5" />}
              sparkline={signupSeries}
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <ChartCard className="lg:col-span-2">
              <GrowthAreaChart users={users} />
            </ChartCard>
            <ChartCard>
              <RoleDonut members={members} admins={admins} />
            </ChartCard>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            <ChartCard>
              <MonthlyBars users={users} />
              <div className="mt-4 border-t border-slate-100 pt-4">
                <p className="flex items-center gap-2 font-Smooch text-xl font-bold">
                  <TrendingUp className="size-4 text-emerald-600" />
                  Signups by month
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  New accounts created each month
                </p>
              </div>
            </ChartCard>

            <ChartCard>
              {postsLoading ? (
                <div className="flex h-full min-h-[12rem] items-center justify-center gap-2 text-sm font-semibold text-slate-400">
                  <Loader2 className="size-4 animate-spin" />
                  Loading moderation data...
                </div>
              ) : (
                <StatusBars
                  items={[
                    {
                      label: "pending",
                      value: statusCounts.pending,
                      tone: "amber",
                    },
                    {
                      label: "accepted",
                      value: statusCounts.accepted,
                      tone: "emerald",
                    },
                    {
                      label: "refused",
                      value: statusCounts.refused,
                      tone: "red",
                    },
                  ]}
                />
              )}
            </ChartCard>

            <ChartCard>
              <VerificationCard users={users} />
            </ChartCard>
          </div>

          <div className="flex items-end justify-between gap-4 px-1 pt-2">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Management
              </span>
              <h2 className="mt-2 font-Smooch text-3xl font-extrabold tracking-tight sm:text-4xl">
                Users &amp; posts
              </h2>
            </div>
            <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-500 sm:inline-flex">
              <Activity className="size-3.5 text-emerald-600" />
              Live tables
            </span>
          </div>

          <AdminTabs />
        </div>
      </div>
    </div>
  );
}
