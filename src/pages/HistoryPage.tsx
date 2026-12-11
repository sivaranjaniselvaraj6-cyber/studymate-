import { useMemo, useState } from "react";
import { useSkills } from "../hooks/useSkills";
import { useStudySessions } from "../hooks/useStudySessions";
import { useStudyTasks } from "../hooks/useStudyTasks";

type Entry = {
  id: string;
  at: Date;
  kind: "session" | "task";
  title: string;
  skillId: string | null;
  detail: string;
};

function formatWhen(date: Date): string {
  return date.toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

export default function HistoryPage() {
  const {
    sessions,
    loading: sessionsLoading,
    error: sessionsError,
  } = useStudySessions();
  const { tasks, loading: tasksLoading, error: tasksError } = useStudyTasks();
  const { skills } = useSkills();
  const [skillFilter, setSkillFilter] = useState("");

  const loading = sessionsLoading || tasksLoading;
  const error = sessionsError ?? tasksError;

  const skillNames = useMemo(
    () => new Map(skills.map((s) => [s.id, s.name])),
    [skills],
  );

  const entries = useMemo<Entry[]>(() => {
    const sessionEntries: Entry[] = sessions.map((s) => ({
      id: `session-${s.id}`,
      at: new Date(s.startedAt),
      kind: "session",
      title: s.skillId
        ? (skillNames.get(s.skillId) ?? "Deleted skill")
        : "General study",
      skillId: s.skillId,
      detail: formatDuration(s.durationSeconds),
    }));

    const taskEntries: Entry[] = tasks
      .filter((t) => t.completed && t.completedAt)
      .map((t) => ({
        id: `task-${t.id}`,
        at: new Date(t.completedAt as string),
        kind: "task",
        title: t.title,
        skillId: t.skillId,
        detail: `Planned ${t.plannedMinutes} min`,
      }));

    return [...sessionEntries, ...taskEntries].sort(
      (a, b) => b.at.getTime() - a.at.getTime(),
    );
  }, [sessions, tasks, skillNames]);

  const visible = skillFilter
    ? entries.filter((e) => e.skillId === skillFilter)
    : entries;

  return (
    <div className="px-10 pt-6 pb-16">
      <div className="flex items-center justify-between border-b border-sapphire-100 pb-3 text-xs font-medium uppercase tracking-widest text-sapphire-600">
        <span>Study history</span>
        <span>{visible.length} records</span>
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <h1 className="font-display text-6xl font-bold text-sapphire-950">
          History
        </h1>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Filter by skill
          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 text-ink focus:border-sapphire-600 focus:outline-none"
          >
            <option value="">All records</option>
            {skills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <section aria-label="History" className="mt-16">
        {loading && <p className="text-sapphire-600">Loading your history…</p>}

        {!loading && error && <p className="text-sm text-accent">{error}</p>}

        {!loading && !error && visible.length === 0 && (
          <p className="text-ink">
            No records yet. Study sessions and completed tasks will appear here.
          </p>
        )}

        {!loading && !error && visible.length > 0 && (
          <ul className="divide-y divide-sapphire-100 border-t border-sapphire-100">
            {visible.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-baseline justify-between gap-4 py-4"
              >
                <div className="min-w-0">
                  <p className="text-ink">{entry.title}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-sapphire-600">
                    {entry.kind === "session"
                      ? "Study session"
                      : "Task completed"}
                  </p>
                </div>
                <div className="text-right text-sm">
                  <p className="text-sapphire-900">{entry.detail}</p>
                  <p className="mt-1 text-xs text-sapphire-600">
                    {formatWhen(entry.at)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
