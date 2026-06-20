import Link from "next/link";
import { notFound } from "next/navigation";
import { mockTrips } from "@/lib/mock-data";
import { cn, formatCurrency, formatDateLabel } from "@/lib/utils";
import { ArrowRightIcon, CalendarIcon, ClockIcon, DownloadIcon, RotateIcon, WalletIcon } from "@/components/icons";

export function TripDetailView({ tripId }: { tripId: string }) {
  const trip = mockTrips.find((item) => item.id === tripId) ?? mockTrips[0];

  if (!trip) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="shell-card-strong rounded-[1.9rem] p-6 text-white">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <div className="panel-kicker">行程详情页</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-50 sm:text-4xl">{trip.title}</h1>
            <p className="mt-3 text-sm leading-7 text-slate-300">{trip.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <MetaPill icon={<CalendarIcon className="h-3.5 w-3.5" />} text={`${formatDateLabel(trip.startDate)} - ${formatDateLabel(trip.endDate)}`} />
              <MetaPill icon={<WalletIcon className="h-3.5 w-3.5" />} text={formatCurrency(trip.budget)} />
              <MetaPill icon={<ClockIcon className="h-3.5 w-3.5" />} text={`${trip.days.length} 天 · ${trip.pace}`} />
              <MetaPill text={trip.status} />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/[0.08]">
              <DownloadIcon className="h-4 w-4" />
              导出文本
            </button>
            <button className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
              <RotateIcon className="h-4 w-4" />
              重新生成
            </button>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
        <section className="space-y-4">
          {trip.days.length > 0 ? (
            trip.days.map((day) => (
              <article key={day.dayIndex} className="surface-card rounded-[1.7rem] p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="panel-kicker">
                      Day {day.dayIndex} · {formatDateLabel(day.date)}
                    </div>
                    <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-50">{day.title}</h2>
                    <p className="mt-2 text-sm leading-7 text-slate-400">{day.summary}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-right">
                    <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Day budget</div>
                    <div className="mt-1 text-xl font-semibold text-slate-50">{formatCurrency(day.dayBudget)}</div>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {day.items.map((item, index) => (
                    <div key={item.id} className="flex gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 to-cyan-300 text-sm font-semibold text-slate-950">
                        {index + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="text-sm font-medium text-slate-50">
                            {item.time} · {item.place}
                          </div>
                          <div className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-300">
                            {item.category}
                          </div>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-400">{item.notes}</p>
                      </div>
                      <div className="shrink-0 text-sm font-semibold text-slate-50">{formatCurrency(item.cost)}</div>
                    </div>
                  ))}
                </div>
              </article>
            ))
          ) : (
            <article className="surface-card rounded-[1.7rem] p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 to-cyan-300 text-slate-950">
                <CalendarIcon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-slate-50">当前行程还未生成完整日程</h2>
              <p className="mt-2 text-sm leading-7 text-slate-400">该计划正在等待重试，或正在被失败任务回退处理。</p>
              <div className="mt-5 flex justify-center">
                <Link
                  href="/planner"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950"
                >
                  返回规划页
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </article>
          )}
        </section>

        <aside className="space-y-6">
          <section className="shell-card-strong rounded-[1.7rem] p-6 text-white">
            <div className="panel-kicker">预算拆分</div>
            <div className="mt-2 text-3xl font-semibold tracking-[-0.03em]">{formatCurrency(trip.budget)}</div>
            <p className="mt-2 text-sm leading-6 text-slate-300">总预算、每日预算和实际开销都按结构化数据展示。</p>
            <div className="mt-5 space-y-3">
              {[
                { label: "交通", value: 780, ratio: 22 },
                { label: "餐饮", value: 1120, ratio: 32 },
                { label: "门票", value: 520, ratio: 15 },
                { label: "住宿", value: 980, ratio: 28 }
              ].map((segment) => (
                <div key={segment.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-300">{segment.label}</span>
                    <span className="text-slate-50">
                      {formatCurrency(segment.value)} · {segment.ratio}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-gradient-to-r from-teal-300 via-cyan-300 to-amber-300" style={{ width: `${segment.ratio}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card rounded-[1.6rem] p-6">
            <div className="panel-kicker">规划运行</div>
            <div className="mt-4 space-y-3">
              {trip.runs.map((run) => (
                <div key={run.id} className="rounded-[1.45rem] border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-medium text-slate-50">{run.provider}</div>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-1 text-xs font-semibold",
                        run.status === "success"
                          ? "bg-emerald-300/15 text-emerald-200"
                          : run.status === "failed"
                            ? "bg-rose-300/15 text-rose-200"
                            : "bg-amber-300/15 text-amber-200"
                      )}
                    >
                      {run.status}
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-slate-400">
                    {run.createdAt} · {run.latencyMs || "pending"} ms
                  </div>
                  {run.errorMessage ? <p className="mt-2 text-sm leading-6 text-rose-200">{run.errorMessage}</p> : null}
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card rounded-[1.6rem] p-6">
            <div className="panel-kicker">行程备注</div>
            <div className="mt-4 space-y-2">
              {trip.notes.map((note) => (
                <div key={note} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-300">
                  {note}
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-100">
                <DownloadIcon className="h-4 w-4" />
                导出 PDF
              </button>
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950">
                再次生成
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function MetaPill({ icon, text }: { icon?: React.ReactNode; text: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-300">
      {icon ? <span className="text-slate-400">{icon}</span> : null}
      <span>{text}</span>
    </div>
  );
}
