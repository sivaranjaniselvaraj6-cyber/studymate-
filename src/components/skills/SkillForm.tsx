import { useState, type FormEvent } from "react";
import type { NewSkill } from "../../types/skill";

type Props = {
  onSubmit: (input: NewSkill) => Promise<unknown>;
  onCancel: () => void;
};

const inputClass =
  "rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 font-normal text-ink focus:border-sapphire-600 focus:outline-none";

export default function SkillForm({ onSubmit, onCancel }: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [hours, setHours] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const estimatedHours = hours.trim() === "" ? null : Number(hours);
    if (
      estimatedHours !== null &&
      (Number.isNaN(estimatedHours) || estimatedHours < 0)
    ) {
      setError("Estimated hours must be a number, 0 or more.");
      return;
    }

    setSaving(true);
    try {
      await onSubmit({ name, description, estimatedHours });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not save the skill.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-xl flex-col gap-5 border-t border-sapphire-100 pt-6"
    >
      <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
        Skill name
        <input
          type="text"
          required
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Operating Systems"
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
        Description{" "}
        <span className="font-normal text-sapphire-600">(optional)</span>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
        Estimated hours{" "}
        <span className="font-normal text-sapphire-600">(optional)</span>
        <input
          type="number"
          min={0}
          step={0.5}
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          className={inputClass}
        />
      </label>

      {error && <p className="text-sm text-accent">{error}</p>}

      <div className="flex items-center gap-6">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-accent px-6 py-3 font-medium text-white disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save skill"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="text-sm text-sapphire-600 underline underline-offset-4"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
