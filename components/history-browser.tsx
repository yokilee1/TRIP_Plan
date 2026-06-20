"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { mockTrips } from "@/lib/mock-data";
import { cn, formatCurrency, formatDateRange } from "@/lib/utils";
import { ArrowRightIcon, FilterIcon, RotateIcon, SearchIcon } from "@/components/icons";

const filters = ["全部", "草稿", "已生成", "失败"] as const;

export function HistoryBrowser() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("全部");

  const trips = useMemo(() => {
    return mockTrips.filter((trip) => {
      const matchesQuery =
        trip.title.includes(query) ||
        trip.destination.includes(query) ||
        trip.origin.includes(query) ||
        trip.preferences.some((item) => item.includes(query));
      const matchesFilter =
        filter === "全部" ||
        (filter === "草稿" && trip.status === "draft") ||
        (filter === "已生成" && trip.status === "ready") ||
        (filter === "失败" && trip.status === "failed");
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  return (
    <div className="space-y-6">
      <section className="shell-card rounded-[1.9rem] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="panel-kicker">历史记录页</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-50">我的行程库</h1>
            <p className="mt-2 text-sm leading-7 text-slate-400">支持再次打开、重新生成和快速筛选历史计划。</p>
          </div>
          <div className="flex gap-3">
            <button className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/[0.08]">
              <RotateIcon className="h-4 w-4" />
              同步历史
            </button>
            <Link
              href="/planner"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950"
            >
              新建计划
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto]">
          <label className="input-shell">
            <SearchIcon className="h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索目的地、标题、偏好"
              className="bg-transparent text-sm outline-none placeholder:text-slate-500"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn("inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition", filter === item ? "chip-active" : "chip")}
              >
                <FilterIcon className="h-4 w-4" />
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4">
        {trips.map((trip) => (
          <article key={trip.id} className="surface-card rounded-[1.7rem] p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-semibold tracking-[-0.02em] text-slate-50">{trip.title}</h2>
                  <StatusBadge status={trip.status} />
                </div>
                <div className="mt-2 text-sm text-slate-400">
                  {trip.origin} → {trip.destination} · {formatDateRange(trip.startDate, trip.endDate)}
                </div>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">{trip.summary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.04] px-4 py-3">
                  <div className="text-xs uppercase tracking-[0.18em] text-slate-500">预算</div>
                  <div className="mt-1 text-lg font-semibold text-slate-50">{formatCurrency(trip.budget)}</div>
                </div>
                <Link
                  href={`/trips/${trip.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950"
                >
                  打开行程
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}

        {trips.length === 0 ? (
          <div className="surface-card rounded-[1.7rem] p-10 text-center text-sm text-slate-400">没有匹配的历史记录</div>
        ) : null}
      </section>
    </div>
  );
}

function StatusBadge({ status }: { status: "draft" | "generating" | "ready" | "failed" }) {
  const styles =
    status === "ready"
      ? "bg-emerald-300/15 text-emerald-200"
      : status === "failed"
        ? "bg-rose-300/15 text-rose-200"
        : status === "generating"
          ? "bg-amber-300/15 text-amber-200"
          : "bg-white/[0.08] text-slate-300";
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", styles)}>{status}</span>;
}
