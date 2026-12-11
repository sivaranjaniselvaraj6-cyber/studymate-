import { useMemo, useState } from "react";
import TaskForm from "../components/planner/TaskForm";
import { useSkills } from "../hooks/useSkills";
import { useStudyTasks } from "../hooks/useStudyTasks";
import type { StudyTask } from "../types/skill";

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDay(key: string, todayKey: string): string {
  if (key === todayKey) return "Today";
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

const priorityClass: Record<StudyTask["priority"], string> = {
  high: "text-accent",
  medium: "text-sapphire-600",
  low: "text-sapphire-600",
};

export default function PlannerPage() {
  const { tasks, loading, error, add, toggle, remove } = useStudyTasks();
  const { skills } = useSkills();
  const [showForm, setShowForm] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const todayKey = toDateKey(new Date());
  const skillNames = useMemo(
    () => new Map(skills.map((s) => [s.id, s.name])),
    [skills],
  );

  // Tasks arrive ordered by date, so grouping keeps that order.
  const groups = useMemo(() => {
    const byDate = new Map<string, StudyTask[]>();
    for (const task of tasks) {
      const list = byDate.get(task.scheduledDate) ?? [];
      list.push(task);
      byDate.set(task.scheduledDate, list);
    }
    return [...byDate.entries()];
  }, [tasks]);

  const doneCount = tasks.filter((t) => t.completed).length;

  async function handleToggle(task: StudyTask) {
    setActionError(null);
    try {
      await toggle(task.id, !task.completed);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Could not update the task.",
      );
    }
  }

  async function handleRemove(id: string) {
    setActionError(null);
    try {
      await remove(id);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Could not delete the task.",
      );
    }
  }

  return (
    <div className="px-10 pt-6 pb-16">
      <div className="flex items-center justify-between border-b border-sapphire-100 pb-3 text-xs font-medium uppercase tracking-widest text-sapphire-600">
        <span>Study planner</span>
        <span>
          {doneCount} of {tasks.length} done
        </span>
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <h1 className="font-display text-6xl font-bold text-sapphire-950">
          Planner
        </h1>
        {!showForm && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="rounded-full bg-accent px-6 py-3 font-medium text-white"
          >
            New task →
          </button>
        )}
      </div>

      {showForm && (
        <div className="mt-12 max-w-4xl">
          <TaskForm
            skills={skills}
            defaultDate={todayKey}
            onSubmit={async (input) => {
              await add(input);
              setShowForm(false);
            }}
          />
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="mt-4 text-sm text-sapphire-600 underline underline-offset-4"
          >
            Cancel
          </button>
        </div>
      )}

      <section aria-label="Planned tasks" className="mt-16">
        {loading && <p className="text-sapphire-600">Loading your plan…</p>}

        {!loading && error && <p className="text-sm text-accent">{error}</p>}

        {!loading && !error && tasks.length === 0 && (
          <p className="text-ink">
            Nothing planned yet. Add a task to start your plan.
          </p>
        )}

        {actionError && (
          <p className="mb-6 text-sm text-accent">{actionError}</p>
        )}

        {!loading &&
          !error &&
          groups.map(([dateKey, dayTasks]) => {
            const plannedMinutes = dayTasks.reduce(
              (sum, t) => sum + t.plannedMinutes,
              0,
            );

            return (
              <div key={dateKey} className="mb-12">
                <div className="flex items-baseline justify-between border-b border-sapphire-100 pb-2">
                  <h2 className="font-display text-2xl font-bold text-sapphire-950">
                    {formatDay(dateKey, todayKey)}
                  </h2>
                  <span className="text-sm text-sapphire-600">
                    {plannedMinutes} min planned
                  </span>
                </div>

                <ul className="divide-y divide-sapphire-100">
                  {dayTasks.map((task) => {
                    const skillName = task.skillId
                      ? skillNames.get(task.skillId)
                      : undefined;

                    return (
                      <li
                        key={task.id}
                        className="flex items-center gap-4 py-4"
                      >
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => handleToggle(task)}
                          aria-label={`Mark ${task.title} as done`}
                          className="h-4 w-4 accent-sapphire-900"
                        />

                        <div className="min-w-0 flex-1">
                          <p
                            className={
                              task.completed
                                ? "text-sapphire-600 line-through"
                                : "text-ink"
                            }
                          >
                            {task.title}
                          </p>
                          <p className="mt-1 text-xs text-sapphire-600">
                            {task.plannedMinutes} min ·{" "}
                            <span className={priorityClass[task.priority]}>
                              {task.priority}
                            </span>
                            {skillName ? ` · ${skillName}` : ""}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemove(task.id)}
                          className="text-xs text-sapphire-600 hover:text-accent"
                        >
                          Remove
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
      </section>
    </div>
  );
}
