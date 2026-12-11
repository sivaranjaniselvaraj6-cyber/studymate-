import type { StudySession, StudyTask } from "../types/skill";

export type DayTotal = {
  key: string;
  label: string;
  hours: number;
};

// Local calendar day as YYYY-MM-DD, matching how tasks store their date.
export function toDayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function lastDays(count: number, today: Date = new Date()): DayTotal[] {
  const days: DayTotal[] = [];
  for (let offset = count - 1; offset >= 0; offset--) {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - offset,
    );
    days.push({
      key: toDayKey(date),
      label: date.toLocaleDateString("en-IN", { weekday: "short" }),
      hours: 0,
    });
  }
  return days;
}

export function hoursPerDay(
  sessions: StudySession[],
  count: number,
  today: Date = new Date(),
): DayTotal[] {
  const days = lastDays(count, today);
  const byKey = new Map(days.map((d) => [d.key, d]));

  for (const session of sessions) {
    const day = byKey.get(toDayKey(new Date(session.startedAt)));
    if (day) day.hours += session.durationSeconds / 3600;
  }

  return days.map((d) => ({ ...d, hours: Math.round(d.hours * 10) / 10 }));
}

export type SkillTotal = {
  skillId: string | null;
  hours: number;
};

// Sessions with no skill are grouped under null, so general study is still counted.
export function hoursPerSkill(sessions: StudySession[]): SkillTotal[] {
  const totals = new Map<string | null, number>();
  for (const session of sessions) {
    const key = session.skillId;
    totals.set(key, (totals.get(key) ?? 0) + session.durationSeconds / 3600);
  }

  return [...totals.entries()]
    .map(([skillId, hours]) => ({
      skillId,
      hours: Math.round(hours * 10) / 10,
    }))
    .sort((a, b) => b.hours - a.hours);
}

export function completionRate(tasks: StudyTask[]): number {
  if (tasks.length === 0) return 0;
  const done = tasks.filter((t) => t.completed).length;
  return Math.round((done / tasks.length) * 100);
}
