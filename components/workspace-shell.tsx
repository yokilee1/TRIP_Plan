"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/mock-data";
import { ArrowRightIcon, CompassIcon, MenuIcon, SparkIcon } from "@/components/icons";

const quickActions = [
  { label: "新建计划", href: "/planner" },
  { label: "查看历史", href: "/history" },
  { label: "进入管理", href: "/admin" }
];

export function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.12),transparent_22%),radial-gradient(circle_at_top_right,rgba(251,191,36,0.1),transparent_18%),linear-gradient(180deg,rgba(4,8,20,1),rgba(11,18,34,1))]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-[304px] shrink-0 border-r border-white/10 bg-slate-950/75 backdrop-blur-xl xl:flex xl:flex-col">
          <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 via-cyan-400 to-amber-300 text-slate-950 shadow-[0_20px_50px_rgba(45,212,191,0.18)]">
              <SparkIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[15px] font-semibold tracking-tight text-slate-50">TripPlanner</div>
              <div className="text-xs text-slate-400">AI 旅游编排平台</div>
            </div>
          </div>

          <div className="sidebar-scroll flex-1 overflow-auto px-4 py-5">
            <div className="mb-4 rounded-[1.6rem] border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-100">
                <CompassIcon className="h-4 w-4 text-teal-300" />
                工作台概览
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                规划、查看和管理行程都从这里开始。假数据可直接驱动页面骨架。
              </p>
            </div>

            <nav className="space-y-2">
              {navItems.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-medium transition",
                      active ? "nav-active" : "nav-inactive"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowRightIcon className={cn("h-4 w-4", active ? "text-teal-100" : "text-slate-500")} />
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8">
              <div className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">快捷入口</div>
              <div className="space-y-2">
                {quickActions.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition hover:border-teal-400/30 hover:bg-white/[0.08]"
                  >
                    <span>{action.label}</span>
                    <MenuIcon className="h-4 w-4 text-slate-500" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="flex min-h-screen min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6 xl:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 via-cyan-400 to-amber-300 text-slate-950 shadow-[0_18px_45px_rgba(45,212,191,0.18)] xl:hidden">
                  <SparkIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-50">
                    {pathname === "/" ? "TripPlanner 首页" : "TripPlanner 工作台"}
                  </div>
                  <div className="text-xs text-slate-400">结构化旅行规划与运营中心</div>
                </div>
              </div>

              <div className="hidden items-center gap-2 md:flex">
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
                  Draft v0.1
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
                  本地 mock 数据
                </div>
              </div>
            </div>
          </header>

          <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 xl:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
