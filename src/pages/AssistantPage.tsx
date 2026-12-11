import { useState, type FormEvent } from "react";
import { useSkills } from "../hooks/useSkills";
import { askAssistant } from "../services/assistant";

export default function AssistantPage() {
  const { skills } = useSkills();
  const [skillId, setSkillId] = useState("");
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setReply(null);
    setLoading(true);

    const skillName = skills.find((s) => s.id === skillId)?.name;

    try {
      setReply(await askAssistant(question, skillName));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="px-10 pt-6 pb-16">
      <div className="flex items-center justify-between border-b border-sapphire-100 pb-3 text-xs font-medium uppercase tracking-widest text-sapphire-600">
        <span>Study assistant</span>
        <span>Ask anything you're studying</span>
      </div>

      <h1 className="font-display mt-12 text-6xl font-bold text-sapphire-950">
        Assistant
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mt-12 flex max-w-3xl flex-col gap-5"
      >
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Studying{" "}
          <span className="font-normal text-sapphire-600">(optional)</span>
          <select
            value={skillId}
            onChange={(e) => setSkillId(e.target.value)}
            className="rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 text-ink focus:border-sapphire-600 focus:outline-none sm:max-w-xs"
          >
            <option value="">No specific skill</option>
            {skills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Your question
          <textarea
            required
            rows={4}
            maxLength={2000}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Explain deadlock prevention with a simple example"
            className="rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 font-normal text-ink focus:border-sapphire-600 focus:outline-none"
          />
        </label>

        <div>
          <button
            type="submit"
            disabled={loading || question.trim().length === 0}
            className="rounded-full bg-accent px-6 py-3 font-medium text-white disabled:opacity-60"
          >
            {loading ? "Thinking…" : "Ask"}
          </button>
        </div>
      </form>

      {error && <p className="mt-10 max-w-3xl text-sm text-accent">{error}</p>}

      {reply && (
        <section
          aria-label="Assistant reply"
          className="mt-12 max-w-3xl border-t border-sapphire-100 pt-8"
        >
          <p className="whitespace-pre-wrap leading-relaxed text-ink">
            {reply}
          </p>
        </section>
      )}
    </div>
  );
}
