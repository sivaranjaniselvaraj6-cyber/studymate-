import { useState } from "react";
import { useFocusTimer, type FinishedSession } from "../hooks/useFocusTimer";
import { useSkills } from "../hooks/useSkills";
import { useSubtopics } from "../hooks/useSubtopics";
import { saveStudySession } from "../services/studySessions";

const selectClass =
  "rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 text-ink focus:border-sapphire-600 focus:outline-none disabled:opacity-60";

function formatTime(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export default function TimerPage() {
  const timer = useFocusTimer();
  const { skills } = useSkills();
  const { subtopics } = useSubtopics();

  const [skillId, setSkillId] = useState("");
  const [subtopicId, setSubtopicId] = useState("");
  const [pending, setPending] = useState<{
    session: FinishedSession;
    skillId: string | null;
    subtopicId: string | null;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const locked = timer.status !== "idle";
  const skillSubtopics = subtopics.filter((s) => s.skillId === skillId);

  async function save(entry: {
    session: FinishedSession;
    skillId: string | null;
    subtopicId: string | null;
  }) {
    setSaving(true);
    setError(null);
    try {
      await saveStudySession({
        skillId: entry.skillId,
        subtopicId: entry.subtopicId,
        ...entry.session,
      });
      setPending(null);
      setMessage(`Saved ${formatTime(entry.session.durationSeconds)}.`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not save the session.",
      );
    } finally {
      setSaving(false);
    }
  }

  function handleFinish() {
    setMessage(null);
    const session = timer.finish();
    if (!session) {
      setMessage("That was too short to save.");
      return;
    }
    const entry = {
      session,
      skillId: skillId || null,
      subtopicId: subtopicId || null,
    };
    setPending(entry);
    save(entry);
  }

  return (
    <div className="px-10 pt-6 pb-16">
      <div className="flex items-center justify-between border-b border-sapphire-100 pb-3 text-xs font-medium uppercase tracking-widest text-sapphire-600">
        <span>Focus timer</span>
        <span>{timer.status}</span>
      </div>

      <h1 className="font-display mt-12 text-6xl font-bold text-sapphire-950">
        Focus
      </h1>

      <div className="mt-10 flex max-w-xl flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
          Studying
          <select
            value={skillId}
            disabled={locked}
            onChange={(e) => {
              setSkillId(e.target.value);
              setSubtopicId("");
            }}
            className={selectClass}
          >
            <option value="">General study (no skill)</option>
            {skills.map((skill) => (
              <option key={skill.id} value={skill.id}>
                {skill.name}
              </option>
            ))}
          </select>
        </label>

        {skillId && (
          <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
            Subtopic{" "}
            <span className="font-normal text-sapphire-600">(optional)</span>
            <select
              value={subtopicId}
              disabled={locked}
              onChange={(e) => setSubtopicId(e.target.value)}
              className={selectClass}
            >
              <option value="">No specific subtopic</option>
              {skillSubtopics.map((subtopic) => (
                <option key={subtopic.id} value={subtopic.id}>
                  {subtopic.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <p
        className="font-display mt-16 text-8xl font-bold tabular-nums text-sapphire-950"
        aria-live="off"
      >
        {formatTime(timer.elapsedSeconds)}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        {timer.status === "idle" && (
          <button
            type="button"
            onClick={timer.start}
            className="rounded-full bg-accent px-8 py-3 font-medium text-white"
          >
            Start
          </button>
        )}

        {timer.status === "running" && (
          <button
            type="button"
            onClick={timer.pause}
            className="rounded-full border border-sapphire-900 px-8 py-3 font-medium text-sapphire-900"
          >
            Pause
          </button>
        )}

        {timer.status === "paused" && (
          <button
            type="button"
            onClick={timer.start}
            className="rounded-full bg-accent px-8 py-3 font-medium text-white"
          >
            Resume
          </button>
        )}

        {timer.status !== "idle" && (
          <button
            type="button"
            onClick={handleFinish}
            disabled={saving}
            className="rounded-full border border-sapphire-900 px-8 py-3 font-medium text-sapphire-900 disabled:opacity-60"
          >
            Finish and save
          </button>
        )}
      </div>

      {pending && error && (
        <div className="mt-8 flex items-center gap-4">
          <p className="text-sm text-accent">{error}</p>
          <button
            type="button"
            onClick={() => save(pending)}
            disabled={saving}
            className="text-sm font-medium text-sapphire-900 underline underline-offset-4"
          >
            Try saving again
          </button>
        </div>
      )}

      {message && <p className="mt-8 text-sm text-sapphire-600">{message}</p>}
    </div>
  );
}
