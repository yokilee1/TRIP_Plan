import { adminMetrics, destinationRanks, feedbackEntries, mockTrips } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";
import { ArrowRightIcon, ChartIcon, SparkIcon, WalletIcon } from "@/components/icons";

export function AdminConsole() {
  const failureTrip = mockTrips.find((trip) => trip.status === "failed");

  return (
    <div className="space-y-6">
      <section className="shell-card-strong rounded-[1.9rem] p-6 text-white">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <div className="panel-kicker">管理页</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-50">运营与任务中心</h1>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              这里集中查看热门目的地、任务成功率、失败任务和用户反馈，而不是只看系统日志。
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-2 text-sm text-slate-200">
              <SparkIcon className="h-4 w-4" />
              今日运行健康
            </div>
            <div className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-teal-200">96.2%</div>
            <div className="mt-1 text-sm text-slate-400">成功率持续稳定</div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-4">
        {adminMetrics.map((metric) => (
          <article key={metric.label} className="surface-card rounded-[1.5rem] p-5">
            <div className="text-sm text-slate-400">{metric.label}</div>
            <div className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-slate-50">{metric.value}</div>
            <div
              className={cn(
                "mt-2 text-sm font-medium",
                metric.tone === "positive" ? "text-emerald-200" : metric.tone === "warning" ? "text-amber-200" : "text-slate-400"
              )}
            >
              {metric.delta}
            </div>
          </article>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <section className="surface-card rounded-[1.8rem] p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="panel-kicker">热门目的地</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-50">目的地排行榜</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-400">本地 mock</div>
          </div>

          <div className="mt-5 space-y-3">
            {destinationRanks.map((item, index) => (
              <div key={item.name} className="flex items-center gap-4 rounded-[1.45rem] border border-white/10 bg-white/[0.04] p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 to-cyan-300 text-sm font-semibold text-slate-950">
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-sm font-medium text-slate-50">{item.name}</div>
                    <div className="text-sm text-slate-400">{item.plans} 份计划</div>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-gradient-to-r from-teal-300 via-cyan-300 to-amber-300" style={{ width: `${item.successRate}%` }} />
                  </div>
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-400">
                    <span>成功率 {item.successRate}%</span>
                    <span>{formatCurrency(item.avgBudget)} 平均预算</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="shell-card-strong rounded-[1.8rem] p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="panel-kicker">失败任务</div>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">排查与重试</h2>
              </div>
              <ChartIcon className="h-5 w-5 text-teal-200" />
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-slate-50">{failureTrip?.title ?? "未知任务"}</div>
                  <div className="mt-1 text-sm text-slate-400">planner-core · timeout / external POI check</div>
                </div>
                <button className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-950">
                  重试任务
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                失败原因和重试动作在这里集中查看，便于排查 POI、天气或模型调用问题。
              </p>
            </div>
          </div>

          <div className="surface-card rounded-[1.8rem] p-6">
            <div className="panel-kicker">用户反馈</div>
            <div className="mt-4 space-y-3">
              {feedbackEntries.map((feedback) => (
                <div key={feedback.id} className="rounded-[1.45rem] border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-sm font-medium text-slate-50">{feedback.user}</div>
                    <span className="rounded-full bg-white/[0.08] px-2.5 py-1 text-xs font-semibold text-slate-300">{feedback.status}</span>
                  </div>
                  <div className="mt-2 text-sm text-slate-400">{feedback.comment}</div>
                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <WalletIcon className="h-4 w-4" />
                    评分 {feedback.score}/5 · {feedback.createdAt}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
