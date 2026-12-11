import { useMemo } from "react";
import { useSkills } from "../hooks/useSkills";
import { useStudySessions } from "../hooks/useStudySessions";
import { useStudyTasks } from "../hooks/useStudyTasks";
import { completionRate, hoursPerDay, hoursPerSkill } from "../utils/analytics";

export default function AnalyticsPage() {
  const {
    sessions,
    loading: sessionsLoading,
    error: sessionsError,
  } = useStudySessions();
  const { tasks, loading: tasksLoading, error: tasksError } = useStudyTasks();
  const { skills } = useSkills();

  const loading = sessionsLoading || tasksLoading;
  const error = sessionsError ?? tasksError;

  const days = useMemo(() => hoursPerDay(sessions, 7), [sessions]);
  const skillTotals = useMemo(() => hoursPerSkill(sessions), [sessions]);
  const rate = useMemo(() => completionRate(tasks), [tasks]);

  const skillNames = new Map(skills.map((s) => [s.id, s.name]));
  const totalHours =
    Math.round(sessions.reduce((sum, s) => sum + s.durationSeconds, 0) / 360) /
    10;
  const weekHours =
    Math.round(days.reduce((sum, d) => sum + d.hours, 0) * 10) / 10;
  const maxDay = Math.max(1, ...days.map((d) => d.hours));
  const maxSkill = Math.max(1, ...skillTotals.map((s) => s.hours));

  return (
    <div className="px-10 pt-6 pb-16">
      <div className="flex items-center justify-between border-b border-sapphire-100 pb-3 text-xs font-medium uppercase tracking-widest text-sapphire-600">
        <span>Progress &amp; analytics</span>
        <span>Last 7 days</span>
      </div>

      <h1 className="font-display mt-12 text-6xl font-bold text-sapphire-950">
        Analytics
      </h1>

      {loading && (
        <p className="mt-12 text-sapphire-600">Loading your progress…</p>
      )}
      {!loading && error && (
        <p className="mt-12 text-sm text-accent">{error}</p>
      )}

      {!loading && !error && (
        <>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-sapphire-100 pt-6 md:grid-cols-3">
            <div>
              <dt className="text-xs font-medium uppercase tracking-widest text-sapphire-600">
                Hours this week
              </dt>
              <dd className="font-display mt-2 text-3xl font-bold text-sapphire-950">
                {weekHours.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-widest text-sapphire-600">
                Total hours
              </dt>
              <dd className="font-display mt-2 text-3xl font-bold text-sapphire-950">
                {totalHours.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-widest text-sapphire-600">
                Tasks completed
              </dt>
              <dd className="font-display mt-2 text-3xl font-bold text-sapphire-950">
                {rate}%
              </dd>
            </div>
          </dl>

          <section aria-labelledby="week-title" className="mt-16">
            <h2
              id="week-title"
              className="text-xs font-medium uppercase tracking-widest text-sapphire-600"
            >
              Study hours per day
            </h2>
            <div className="mt-6 flex h-56 items-end gap-4 border-b border-sapphire-100">
              {days.map((day) => (
                <div
                  key={day.key}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs text-sapphire-600">
                    {day.hours > 0 ? day.hours.toFixed(1) : ""}
                  </span>
                  <div
                    className="w-full rounded-t-sm bg-sapphire-800"
                    style={{
                      height: `${(day.hours / maxDay) * 100}%`,
                      minHeight: day.hours > 0 ? "4px" : "0",
                    }}
                    aria-label={`${day.label}: ${day.hours} hours`}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-4">
              {days.map((day) => (
                <span
                  key={day.key}
                  className="flex-1 text-center text-xs text-sapphire-600"
                >
                  {day.label}
                </span>
              ))}
            </div>
          </section>

          <section aria-labelledby="skill-title" className="mt-16 max-w-2xl">
            <h2
              id="skill-title"
              className="text-xs font-medium uppercase tracking-widest text-sapphire-600"
            >
              Hours by skill
            </h2>
            {skillTotals.length === 0 ? (
              <p className="mt-6 text-ink">No study sessions recorded yet.</p>
            ) : (
              <ul className="mt-6 flex flex-col gap-5">
                {skillTotals.map((item) => {
                  const label = item.skillId
                    ? (skillNames.get(item.skillId) ?? "Deleted skill")
                    : "General study";
                  return (
                    <li key={item.skillId ?? "general"}>
                      <div className="flex items-baseline justify-between text-sm text-ink">
                        <span>{label}</span>
                        <span className="text-sapphire-600">
                          {item.hours.toFixed(1)} h
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sapphire-100">
                        <div
                          className="h-full rounded-full bg-sapphire-800"
                          style={{ width: `${(item.hours / maxSkill) * 100}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
