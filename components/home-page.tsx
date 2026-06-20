import Link from "next/link";
import { mockTrips } from "@/lib/mock-data";
import { formatCurrency, formatDateRange } from "@/lib/utils";
import { ArrowRightIcon, CalendarIcon, ChartIcon, CompassIcon, PinIcon, SparkIcon, WalletIcon } from "@/components/icons";

const featureCards = [
  {
    icon: CompassIcon,
    title: "结构化生成",
    body: "把出发地、目的地、预算、节奏和偏好转成可执行的每日行程。"
  },
  {
    icon: CalendarIcon,
    title: "日程可编辑",
    body: "按天查看线路、时间、预算和注意事项，适合二次调整。"
  },
  {
    icon: ChartIcon,
    title: "运营可观测",
    body: "失败任务、成功率和热门目的地都在管理页里集中呈现。"
  }
];

export function HomePage() {
  const featuredTrip = mockTrips[0];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 hero-grid-dark shadow-[0_30px_120px_rgba(3,7,18,0.45)]">
        <div className="grid gap-8 p-6 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-teal-100">
              <SparkIcon className="h-3.5 w-3.5 text-teal-200" />
              TripPlanner · AI 旅游规划平台
            </div>

            <div className="max-w-2xl space-y-4">
              <h1 className="text-balance text-4xl font-semibold tracking-[-0.04em] text-slate-50 sm:text-5xl lg:text-6xl">
                让旅行计划像一块可编辑的航图，而不是一段聊天答案。
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-300">
                从结构化表单开始，生成行程、预算、路线和二次调整入口。页面更像 AI 控制台，而不是普通表格后台。
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/planner"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_40px_rgba(45,212,191,0.22)] transition hover:-translate-y-0.5"
              >
                开始规划
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/history"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/[0.25] hover:bg-white/[0.08]"
              >
                查看历史计划
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "生成结构化行程", value: "1 次提交" },
                { label: "预算拆分与节奏建议", value: "3 - 7 天" },
                { label: "支持再次生成和导出", value: "本地 mock" }
              ].map((item) => (
                <div key={item.label} className="surface-card rounded-[1.4rem] p-4">
                  <div className="panel-kicker">{item.label}</div>
                  <div className="mt-2 text-lg font-semibold tracking-[-0.02em] text-slate-50">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-[1.8rem] p-5 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="panel-kicker">示例行程</div>
                <div className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-slate-50">{featuredTrip.title}</div>
                <div className="mt-2 text-sm text-slate-400">
                  {featuredTrip.origin} → {featuredTrip.destination} · {formatDateRange(featuredTrip.startDate, featuredTrip.endDate)}
                </div>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-teal-100">{featuredTrip.status}</div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex flex-wrap gap-2">
                  {featuredTrip.preferences.map((preference) => (
                    <span key={preference} className="chip">
                      {preference}
                    </span>
                  ))}
                </div>
              </div>

              {featuredTrip.days.slice(0, 3).map((day) => (
                <div key={day.dayIndex} className="surface-card-light rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium text-slate-100">
                        Day {day.dayIndex} · {day.title}
                      </div>
                      <p className="mt-1 text-sm leading-6 text-slate-400">{day.summary}</p>
                    </div>
                    <div className="text-right text-sm text-teal-100">{formatCurrency(day.dayBudget)}</div>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-teal-300/20 bg-gradient-to-r from-teal-400/12 to-cyan-400/10 p-4">
                <div className="flex items-center gap-2 text-sm text-teal-100">
                  <WalletIcon className="h-4 w-4" />
                  总预算 {formatCurrency(featuredTrip.budget)} · 日均 {formatCurrency(featuredTrip.dailyBudget)}
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  预算、节奏和每日安排都在同一张卡片中呈现，适合快速理解，也适合继续编辑。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {featureCards.map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.title} className="surface-card rounded-[1.6rem] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 to-cyan-300 text-slate-950">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-slate-50">{card.title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-400">{card.body}</p>
            </article>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="surface-card rounded-[1.8rem] p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="panel-kicker">产品链路</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-50">从提交需求到保存为行程库</h2>
            </div>
            <Link href="/admin" className="text-sm font-medium text-teal-200 transition hover:text-teal-100">
              查看运营台
            </Link>
          </div>
          <div className="mt-6 space-y-3">
            {[
              "输入出发地、目的地、预算和偏好",
              "生成按天组织的结构化行程",
              "保存到历史记录，随时打开或重生成",
              "导出文本 / PDF 占位按钮直接可见",
              "后台监控失败任务和用户反馈"
            ].map((step, index) => (
              <div key={step} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-cyan-300 text-sm font-semibold text-slate-950">
                  {index + 1}
                </div>
                <p className="pt-0.5 text-sm leading-7 text-slate-300">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card-strong rounded-[1.8rem] p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="panel-kicker">示例预览</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-50">行程详情页布局</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">mock</div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {mockTrips.map((trip) => (
              <div key={trip.id} className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-slate-50">{trip.title}</div>
                    <div className="mt-1 text-sm text-slate-400">
                      <PinIcon className="mr-1 inline-block h-4 w-4" />
                      {trip.destination}
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200">{trip.status}</span>
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
                  <span>{trip.days.length} 天</span>
                  <span>{formatCurrency(trip.budget)}</span>
                </div>
                <Link href={`/trips/${trip.id}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-teal-200 transition hover:text-teal-100">
                  查看详情
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
