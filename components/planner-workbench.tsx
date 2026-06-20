"use client";

import { useEffect, useMemo, useState } from "react";
import { adminMetrics, mockTrips, preferences, templates } from "@/lib/mock-data";
import { cn, formatCurrency, formatDateLabel } from "@/lib/utils";
import type { Pace, TripPlan } from "@/lib/types";
import { ArrowRightIcon, ClockIcon, DownloadIcon, RotateIcon, SearchIcon, SparkIcon, WalletIcon } from "@/components/icons";

type PlannerState = "draft" | "generating" | "ready" | "failed";

const defaultForm = {
  origin: "上海",
  destination: "成都",
  startDate: "2026-05-01",
  endDate: "2026-05-04",
  budget: "3500",
  pace: "standard" as Pace,
  template: "balanced",
  interest: ["美食", "历史文化"],
  travelers: "2"
};

export function PlannerWorkbench() {
  const [form, setForm] = useState(defaultForm);
  const [state, setState] = useState<PlannerState>("draft");
  const [selectedTripId, setSelectedTripId] = useState(mockTrips[0].id);

  const selectedTrip = useMemo(() => mockTrips.find((trip) => trip.id === selectedTripId) ?? mockTrips[0], [selectedTripId]);

  useEffect(() => {
    if (state !== "generating") return;
    const timer = window.setTimeout(() => {
      const shouldFail = Number(form.budget) < 2000 || form.destination === "伊犁";
      setState(shouldFail ? "failed" : "ready");
    }, 1600);

    return () => window.clearTimeout(timer);
  }, [state, form.budget, form.destination]);

  const toggleInterest = (value: string) => {
    setForm((current) => {
      const present = current.interest.includes(value);
      return {
        ...current,
        interest: present ? current.interest.filter((item) => item !== value) : [...current.interest, value]
      };
    });
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setState("generating");
    setSelectedTripId(mockTrips[0].id);
  };

  const previewTrip = state === "ready" ? mockTrips[0] : selectedTrip;

  return (
    <div className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
      <section className="surface-card rounded-[1.9rem] p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="panel-kicker">规划页</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-50">输入需求，生成结构化旅行计划</h1>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-400">
              左侧表单负责收集结构化输入，右侧实时展示生成状态、每日安排和预算拆分。
            </p>
          </div>
          <div className="hidden rounded-[1.2rem] border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-400 md:block">
            <div className="font-medium text-slate-200">三种本地状态</div>
            <div className="mt-1">待生成 / 生成中 / 成功</div>
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="出发地">
              <input className="input-field" value={form.origin} onChange={(e) => setForm((current) => ({ ...current, origin: e.target.value }))} />
            </Field>
            <Field label="目的地">
              <input className="input-field" value={form.destination} onChange={(e) => setForm((current) => ({ ...current, destination: e.target.value }))} />
            </Field>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Field label="开始日期">
              <input type="date" className="input-field" value={form.startDate} onChange={(e) => setForm((current) => ({ ...current, startDate: e.target.value }))} />
            </Field>
            <Field label="结束日期">
              <input type="date" className="input-field" value={form.endDate} onChange={(e) => setForm((current) => ({ ...current, endDate: e.target.value }))} />
            </Field>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_160px]">
            <Field label="总预算">
              <input type="number" min="500" className="input-field" value={form.budget} onChange={(e) => setForm((current) => ({ ...current, budget: e.target.value }))} />
            </Field>
            <Field label="同行人数">
              <input type="number" min="1" className="input-field" value={form.travelers} onChange={(e) => setForm((current) => ({ ...current, travelers: e.target.value }))} />
            </Field>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_160px]">
            <Field label="节奏">
              <select className="input-field" value={form.pace} onChange={(e) => setForm((current) => ({ ...current, pace: e.target.value as Pace }))}>
                <option value="light">轻松</option>
                <option value="standard">均衡</option>
                <option value="deep">深度游</option>
              </select>
            </Field>
            <Field label="模板">
              <select className="input-field" value={form.template} onChange={(e) => setForm((current) => ({ ...current, template: e.target.value }))}>
                {templates.map((template) => (
                  <option key={template.key} value={template.key}>
                    {template.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div>
            <div className="mb-2 text-sm font-medium text-slate-100">偏好标签</div>
            <div className="flex flex-wrap gap-2">
              {preferences.map((item) => {
                const active = form.interest.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={cn("chip transition", active && "chip-active")}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5"
            >
              生成行程
              <ArrowRightIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/[0.08]"
              onClick={() => {
                setForm(defaultForm);
                setState("draft");
              }}
            >
              <RotateIcon className="h-4 w-4" />
              重置
            </button>
          </div>
        </form>
      </section>

      <section className="space-y-6">
        <div className="shell-card-strong rounded-[1.9rem] p-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="panel-kicker">结果预览</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-slate-50">三种状态的本地示意</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              <ClockIcon className="mr-1 inline h-3.5 w-3.5" />
              {state === "generating" ? "生成中" : state === "ready" ? "成功" : state === "failed" ? "失败" : "待生成"}
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            <StateCard title="待生成" active={state === "draft"} description="填写表单后等待任务发起，右侧先保留摘要和空状态。">
              <PreviewSkeleton />
            </StateCard>
            <StateCard title="生成中" active={state === "generating"} description="展示任务进度、外部信息源校验和调度中的临时状态。">
              <GeneratingState />
            </StateCard>
            <StateCard title="成功" active={state === "ready"} description="呈现结构化输出、预算拆分和按天的行程内容。">
              <TripPreview trip={previewTrip} />
            </StateCard>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <InfoPanel title="当前输入摘要" icon={<SearchIcon className="h-4 w-4" />}>
            <PreviewLine label="路线" value={`${form.origin} → ${form.destination}`} />
            <PreviewLine label="时间" value={`${formatDateLabel(form.startDate)} - ${formatDateLabel(form.endDate)}`} />
            <PreviewLine label="预算" value={formatCurrency(Number(form.budget || 0))} />
            <PreviewLine label="偏好" value={form.interest.join(" · ")} />
          </InfoPanel>

          <InfoPanel title="任务指标" icon={<SparkIcon className="h-4 w-4" />}>
            {adminMetrics.slice(0, 3).map((metric) => (
              <div key={metric.label} className="flex items-center justify-between border-b border-white/10 py-3 last:border-0">
                <div>
                  <div className="text-sm text-slate-400">{metric.label}</div>
                  <div className="mt-1 text-lg font-semibold text-slate-50">{metric.value}</div>
                </div>
                <div className="text-sm text-teal-200">{metric.delta}</div>
              </div>
            ))}
          </InfoPanel>
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-2 text-sm font-medium text-slate-100">{label}</div>
      {children}
    </label>
  );
}

function PreviewLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 py-3 last:border-0">
      <div className="text-sm text-slate-400">{label}</div>
      <div className="max-w-[68%] text-right text-sm text-slate-50">{value}</div>
    </div>
  );
}

function StateCard({
  title,
  description,
  active,
  children
}: {
  title: string;
  description: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-[1.5rem] border p-4 transition",
        active ? "border-teal-300/40 bg-teal-300/6" : "border-white/10 bg-white/[0.03] opacity-70"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-medium text-slate-50">{title}</div>
        <div
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
            active ? "bg-teal-300/15 text-teal-100" : "bg-white/[0.08] text-slate-300"
          )}
        >
          {active ? "active" : "preview"}
        </div>
      </div>
      <p className="mt-1 text-sm leading-6 text-slate-400">{description}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function PreviewSkeleton() {
  return (
    <div className="space-y-3 rounded-2xl border border-dashed border-white/[0.12] p-4">
      <div className="h-4 w-1/2 rounded bg-white/10" />
      <div className="h-3 w-3/4 rounded bg-white/10" />
      <div className="grid gap-2 md:grid-cols-2">
        <div className="h-16 rounded-2xl bg-white/5" />
        <div className="h-16 rounded-2xl bg-white/5" />
      </div>
    </div>
  );
}

function GeneratingState() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center gap-3">
        <div className="h-3 w-3 animate-pulse rounded-full bg-teal-300" />
        <div className="text-sm text-slate-200">正在协调 POI、预算和路线约束</div>
      </div>
      <div className="mt-4 space-y-3">
        <div className="h-3 w-5/6 animate-pulse rounded bg-white/10" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-white/10" />
        <div className="h-3 w-4/5 animate-pulse rounded bg-white/10" />
      </div>
    </div>
  );
}

function TripPreview({ trip }: { trip: TripPlan }) {
  return (
    <div className="space-y-3">
      {trip.days.slice(0, 3).map((day) => (
        <div key={day.dayIndex} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-slate-50">
                Day {day.dayIndex} · {day.title}
              </div>
              <p className="mt-1 text-sm leading-6 text-slate-400">{day.summary}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-teal-100">{formatCurrency(day.dayBudget)}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">{day.items.length} stops</div>
            </div>
          </div>
        </div>
      ))}
      <div className="rounded-2xl border border-teal-300/20 bg-gradient-to-r from-teal-400/12 to-cyan-400/10 p-4 text-sm text-slate-200">
        <WalletIcon className="mr-2 inline h-4 w-4 text-teal-100" />
        总预算 {formatCurrency(trip.budget)} · 日均 {formatCurrency(trip.dailyBudget)}
      </div>
    </div>
  );
}

function InfoPanel({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="surface-card rounded-[1.6rem] p-5">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-50">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 to-cyan-300 text-slate-950">{icon}</span>
        {title}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}
