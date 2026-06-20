export type TripStatus = "draft" | "generating" | "ready" | "failed";
export type Pace = "light" | "standard" | "deep";
export type PlannerRunStatus = "success" | "failed" | "queued";
export type FeedbackStatus = "unread" | "reviewed" | "closed";

export interface TripItem {
  id: string;
  time: string;
  place: string;
  category: string;
  notes: string;
  cost: number;
}

export interface TripDay {
  dayIndex: number;
  date: string;
  title: string;
  summary: string;
  dayBudget: number;
  items: TripItem[];
}

export interface PlannerRun {
  id: string;
  provider: string;
  status: PlannerRunStatus;
  latencyMs: number;
  createdAt: string;
  errorMessage?: string;
}

export interface TripPlan {
  id: string;
  title: string;
  origin: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  dailyBudget: number;
  pace: Pace;
  preferences: string[];
  status: TripStatus;
  summary: string;
  transportHint: string;
  weatherHint: string;
  notes: string[];
  generatedAt: string;
  updatedAt: string;
  days: TripDay[];
  runs: PlannerRun[];
}

export interface FeedbackEntry {
  id: string;
  tripId: string;
  user: string;
  score: number;
  comment: string;
  status: FeedbackStatus;
  createdAt: string;
}

export interface AdminMetric {
  label: string;
  value: string;
  delta: string;
  tone: "positive" | "neutral" | "warning";
}

export interface DestinationRank {
  name: string;
  plans: number;
  successRate: number;
  avgBudget: number;
}
