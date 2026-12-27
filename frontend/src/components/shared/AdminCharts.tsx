import { useMemo, useState } from "react";
import type { user } from "types/user.type";
import { cn } from "@/lib/utils";

type MonthPoint = { label: string; value: number };

function buildMonthlyData(users: user[]) {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  let baseline = 0;
  const monthCounts = Array.from({ length: 6 }, () => 0);

  users.forEach((u) => {
    const created = new Date(u.created_At);
    if (Number.isNaN(created.getTime())) return;
    if (created < start) {
      baseline += 1;
      return;
    }
    const diff =
      (created.getFullYear() - start.getFullYear()) * 12 +
      (created.getMonth() - start.getMonth());
    if (diff >= 0 && diff < 6) monthCounts[diff] += 1;
  });

  const points: MonthPoint[] = monthCounts.map((count, index) => {
    const d = new Date(start.getFullYear(), start.getMonth() + index, 1);
    return {
      label: d.toLocaleDateString([], { month: "short" }),
      value: count,
    };
  });

  const cumulative: MonthPoint[] = [];
  let running = baseline;
  points.forEach((p) => {
    running += p.value;
    cumulative.push({ label: p.label, value: running });
  });

  return { monthly: points, cumulative };
}

export function GrowthAreaChart({ users }: { users: user[] }) {
  const [active, setActive] = useState<number | null>(null);
  const { cumulative } = useMemo(() => buildMonthlyData(users), [users]);

  const W = 640;
  const H = 250;
  const padL = 42;
  const padR = 18;
  const padT = 22;
  const padB = 34;

  const rawMax = Math.max(...cumulative.map((d) => d.value), 1);
  const step = Math.max(1, Math.ceil(rawMax / 4));
  const max = step * 4;

  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const x = (i: number) =>
    padL + (cumulative.length > 1 ? (i / (cumulative.length - 1)) * innerW : innerW / 2);
  const y = (v: number) => padT + innerH - (v / max) * innerH;

  const linePath = cumulative
    .map((d, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(d.value).toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${x(cumulative.length - 1).toFixed(1)} ${
    padT + innerH
  } L ${x(0).toFixed(1)} ${padT + innerH} Z`;

  const gridValues = [0, 1, 2, 3, 4].map((i) => step * i);
  const latest = cumulative[cumulative.length - 1]?.value ?? 0;
  const first = cumulative[0]?.value ?? 0;
  const growth = latest - first;

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-Smooch text-2xl font-bold leading-tight">
            Community growth
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Cumulative accounts over the last 6 months
          </p>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold",
            growth >= 0
              ? "bg-[#EAF8D8] text-emerald-700"
              : "bg-red-50 text-red-600"
          )}
        >
          {growth >= 0 ? "+" : ""}
          {growth} this window
        </span>
      </div>

      <div className="relative w-full flex-1">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Community growth chart"
        >
          <defs>
            <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C8FF3D" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#C8FF3D" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="growthStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#84CC16" />
            </linearGradient>
          </defs>

          {gridValues.map((v) => (
            <g key={v}>
              <line
                x1={padL}
                x2={W - padR}
                y1={y(v)}
                y2={y(v)}
                stroke="#E2E8F0"
                strokeDasharray="4 6"
                strokeWidth="1"
              />
              <text
                x={padL - 10}
                y={y(v) + 4}
                textAnchor="end"
                className="fill-slate-400 text-[10px] font-semibold"
              >
                {v}
              </text>
            </g>
          ))}

          <path d={areaPath} fill="url(#growthFill)" />
          <path
            d={linePath}
            fill="none"
            stroke="url(#growthStroke)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {cumulative.map((d, i) => (
            <g key={d.label}>
              <text
                x={x(i)}
                y={H - 10}
                textAnchor="middle"
                className="fill-slate-400 text-[10px] font-bold uppercase tracking-wider"
              >
                {d.label}
              </text>
              {active === i && (
                <line
                  x1={x(i)}
                  x2={x(i)}
                  y1={padT}
                  y2={padT + innerH}
                  stroke="#0A110D"
                  strokeOpacity="0.12"
                  strokeWidth="1.5"
                />
              )}
              <circle
                cx={x(i)}
                cy={y(d.value)}
                r={active === i ? 6 : 4}
                fill={active === i ? "#0A110D" : "#FFFFFF"}
                stroke={active === i ? "#C8FF3D" : "#10B981"}
                strokeWidth="2.5"
              />
              {active === i && (
                <g transform={`translate(${Math.min(Math.max(x(i), padL + 38), W - padR - 38)}, ${Math.max(y(d.value) - 34, 2)})`}>
                  <rect
                    x={-38}
                    y={-18}
                    width="76"
                    height="24"
                    rx="8"
                    fill="#0A110D"
                  />
                  <text
                    x={0}
                    y={-2}
                    textAnchor="middle"
                    className="fill-white text-[11px] font-bold"
                  >
                    {d.value} users
                  </text>
                </g>
              )}
              <rect
                x={x(i) - innerW / 12}
                y={padT}
                width={innerW / 6}
                height={innerH}
                fill="transparent"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
              />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

export function Sparkline({
  values,
  className,
}: {
  values: number[];
  className?: string;
}) {
  const width = 96;
  const height = 34;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = Math.max(max - min, 1);

  const points = values
    .map((v, i) => {
      const px = values.length > 1 ? (i / (values.length - 1)) * width : width / 2;
      const py = height - 3 - ((v - min) / range) * (height - 8);
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    })
    .join(" ");

  const id = `spark-${values.join("-")}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("h-9 w-24 overflow-visible", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8FF3D" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#C8FF3D" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${height} ${points} ${width},${height}`}
        fill={`url(#${id})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke="#10B981"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MonthlyBars({ users }: { users: user[] }) {
  const { monthly } = useMemo(() => buildMonthlyData(users), [users]);
  const max = Math.max(...monthly.map((m) => m.value), 1);

  return (
    <div className="flex h-40 items-end gap-3">
      {monthly.map((m) => (
        <div
          key={m.label}
          className="group flex h-full flex-1 flex-col items-center justify-end gap-2"
        >
          <span className="text-[10px] font-bold text-slate-400 opacity-0 transition-opacity group-hover:opacity-100">
            {m.value}
          </span>
          <div
            className="w-full max-w-9 rounded-t-xl bg-gradient-to-t from-emerald-500 to-[#C8FF3D] transition-all duration-300 group-hover:from-[#0A110D] group-hover:to-emerald-500"
            style={{ height: `${Math.max((m.value / max) * 100, 4)}%` }}
          />
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {m.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function RoleDonut({
  members,
  admins,
}: {
  members: number;
  admins: number;
}) {
  const total = members + admins;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const segments = [
    { label: "Members", value: members, color: "#C8FF3D" },
    { label: "Admins", value: admins, color: "#0A110D" },
  ];

  let offset = 0;

  return (
    <div className="flex h-full flex-col">
      <div>
        <h3 className="font-Smooch text-2xl font-bold leading-tight">
          Roles split
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Who keeps the hub running
        </p>
      </div>

      <div className="mt-4 flex flex-1 flex-col items-center justify-center gap-5 sm:flex-row">
        <div className="relative h-36 w-36 shrink-0">
          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="#EEF2E8"
              strokeWidth="20"
            />
            {total > 0 &&
              segments.map((seg) => {
                const length = (seg.value / total) * circumference;
                const dash = Math.max(length - 4, 0);
                const el = (
                  <circle
                    key={seg.label}
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="20"
                    strokeLinecap="round"
                    strokeDasharray={`${dash} ${circumference - dash}`}
                    strokeDashoffset={-offset}
                  />
                );
                offset += length;
                return el;
              })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-Smooch text-3xl font-extrabold leading-none">
              {total}
            </span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              accounts
            </span>
          </div>
        </div>

        <div className="flex w-full flex-col gap-3">
          {segments.map((seg) => (
            <div
              key={seg.label}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5"
            >
              <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-600">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: seg.color }}
                />
                {seg.label}
              </span>
              <span className="text-sm font-extrabold text-slate-900">
                {total > 0 ? Math.round((seg.value / total) * 100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StatusBars({
  items,
}: {
  items: { label: string; value: number; tone: "amber" | "emerald" | "red" }[];
}) {
  const total = items.reduce((acc, item) => acc + item.value, 0);
  const toneMap = {
    amber: "from-amber-400 to-orange-500",
    emerald: "from-emerald-400 to-[#C8FF3D]",
    red: "from-red-400 to-rose-500",
  } as const;

  return (
    <div className="flex h-full flex-col">
      <div>
        <h3 className="font-Smooch text-2xl font-bold leading-tight">
          Post moderation
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Status mix of the latest loaded page
        </p>
      </div>

      <div className="mt-6 flex flex-1 flex-col justify-center gap-5">
        {items.map((item) => {
          const pct = total > 0 ? Math.round((item.value / total) * 100) : 0;
          return (
            <div key={item.label} className="group">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-bold capitalize text-slate-700">
                  {item.label}
                </span>
                <span className="font-extrabold text-slate-900">
                  {item.value}
                  <span className="ml-1.5 text-xs font-bold text-slate-400">
                    {pct}%
                  </span>
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={cn(
                    "h-full rounded-full bg-gradient-to-r transition-all duration-500",
                    toneMap[item.tone]
                  )}
                  style={{ width: `${Math.max(pct, item.value > 0 ? 4 : 0)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function VerificationCard({ users }: { users: user[] }) {
  const verified = users.filter((u) => u.isVerified).length;
  const unverified = users.length - verified;
  const pct = users.length > 0 ? Math.round((verified / users.length) * 100) : 0;

  return (
    <div className="flex h-full flex-col">
      <div>
        <h3 className="font-Smooch text-2xl font-bold leading-tight">
          Verification rate
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Accounts that confirmed their email
        </p>
      </div>

      <div className="mt-5 flex items-end justify-between gap-3">
        <span className="font-Smooch text-5xl font-extrabold leading-none text-emerald-600">
          {pct}%
        </span>
        <span className="pb-1 text-sm font-semibold text-slate-500">
          {verified} of {users.length} verified
        </span>
      </div>

      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-[#C8FF3D] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF8D8] px-3.5 py-1.5 text-xs font-bold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {verified} verified
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          {unverified} pending
        </span>
      </div>
    </div>
  );
}
