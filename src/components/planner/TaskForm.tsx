import { useState, type FormEvent } from "react";
import type { NewStudyTask, Priority, Skill } from "../../types/skill";

type Props = {
  skills: Skill[];
  defaultDate: string;
  onSubmit: (input: NewStudyTask) => Promise<unknown>;
};

const inputClass =
  "rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 text-ink focus:border-sapphire-600 focus:outline-none";

export default function TaskForm({ skills, defaultDate, onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(defaultDate);
  const [minutes, setMinutes] = useState("30");
  const [priority, setPriority] = useState<Priority>("medium");
  const [skillId, setSkillId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const planned = Number(minutes);
    if (!Number.isInteger(planned) || planned < 5 || planned > 480) {
      setError(
        "Planned time must be a whole number of minutes, between 5 and 480.",
      );
      return;
    }

    setSaving(true);
    try {
      await onSubmit({
        title,
        scheduledDate: date,
        plannedMinutes: planned,
        priority,
        skillId: skillId || null,
      });
      setTitle("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the task.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 border-t border-sapphire-100 pt-6"
    >
      <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
        Task
        <input
          type="text"
          required
          maxLength={120}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Revise deadlock examples"
          className={inputClass}
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Date
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Minutes
          <input
            type="number"
            min={5}
            max={480}
            step={5}
            required
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Priority
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className={inputClass}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Skill{" "}
          <span className="font-normal text-sapphire-600">(optional)</span>
          <select
            value={skillId}
            onChange={(e) => setSkillId(e.target.value)}
            className={inputClass}
          >
            <option value="">No skill</option>
            {skills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && <p className="text-sm text-accent">{error}</p>}

      <div>
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-accent px-6 py-3 font-medium text-white disabled:opacity-60"
        >
          {saving ? "Saving…" : "Add task"}
        </button>
      </div>
    </form>
  );
}
