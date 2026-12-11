import { useState, type FormEvent } from "react";
import type { Subtopic } from "../../types/skill";

type Props = {
  subtopics: Subtopic[];
  onAdd: (name: string) => Promise<void>;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
};

const inputClass =
  "flex-1 rounded-lg border border-sapphire-100 bg-white px-3 py-2 text-sm text-ink focus:border-sapphire-600 focus:outline-none";

export default function SubtopicList({
  subtopics,
  onAdd,
  onToggle,
  onDelete,
}: Props) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    try {
      await onAdd(draft);
      setDraft("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not add the subtopic.",
      );
    }
  }

  return (
    <div className="mt-4 flex flex-col gap-3">
      {subtopics.length === 0 && (
        <p className="text-sm text-sapphire-600">
          No subtopics yet. Break this skill into smaller topics.
        </p>
      )}

      <ul className="flex flex-col gap-2">
        {subtopics.map((subtopic) => (
          <li
            key={subtopic.id}
            className="flex items-center justify-between gap-4"
          >
            <label className="flex items-center gap-3 text-sm text-ink">
              <input
                type="checkbox"
                checked={subtopic.completed}
                onChange={(e) => onToggle(subtopic.id, e.target.checked)}
                className="h-4 w-4 accent-sapphire-900"
              />
              <span
                className={
                  subtopic.completed ? "text-sapphire-600 line-through" : ""
                }
              >
                {subtopic.name}
              </span>
            </label>
            <button
              type="button"
              onClick={() => onDelete(subtopic.id)}
              className="text-xs text-sapphire-600 hover:text-accent"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={handleAdd} className="flex items-center gap-3">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a subtopic"
          maxLength={120}
          className={inputClass}
        />
        <button
          type="submit"
          disabled={draft.trim().length === 0}
          className="text-sm font-medium text-sapphire-900 underline underline-offset-4 disabled:opacity-40"
        >
          Add
        </button>
      </form>

      {error && <p className="text-sm text-accent">{error}</p>}
    </div>
  );
}
