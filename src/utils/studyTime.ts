import type { StudySession } from "../types/skill";

export function secondsToHours(seconds: number): number {
  return seconds / 3600;
}

export function isSameLocalDay(iso: string, day: Date = new Date()): boolean {
  const date = new Date(iso);
  return (
    date.getFullYear() === day.getFullYear() &&
    date.getMonth() === day.getMonth() &&
    date.getDate() === day.getDate()
  );
}

export function totalSecondsToday(
  sessions: StudySession[],
  day: Date = new Date(),
): number {
  return sessions
    .filter((s) => isSameLocalDay(s.startedAt, day))
    .reduce((sum, s) => sum + s.durationSeconds, 0);
}

export function totalSecondsForSkill(
  sessions: StudySession[],
  skillId: string,
): number {
  return sessions
    .filter((s) => s.skillId === skillId)
    .reduce((sum, s) => sum + s.durationSeconds, 0);
}

export function hoursRemaining(
  estimatedHours: number | null,
  spentSeconds: number,
): number {
  if (estimatedHours === null) return 0;
  return Math.max(0, estimatedHours - secondsToHours(spentSeconds));
}
