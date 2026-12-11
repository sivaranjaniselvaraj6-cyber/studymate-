import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { signOut } from "../services/auth";
import { getDailyGoalHours, saveDailyGoalHours } from "../services/settings";

const inputClass =
  "w-32 rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 text-ink focus:border-sapphire-600 focus:outline-none";

export default function SettingsPage() {
  const navigate = useNavigate();
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getDailyGoalHours()
      .then((hours) => setGoal(String(hours)))
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Could not load settings.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);

    const hours = Number(goal);
    setSaving(true);
    try {
      await saveDailyGoalHours(hours);
      setMessage("Daily goal saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the goal.");
    } finally {
      setSaving(false);
    }
  }

  async function handleSignOut() {
    await signOut();
    navigate("/signin", { replace: true });
  }

  return (
    <div className="px-10 pt-6 pb-16">
      <div className="border-b border-sapphire-100 pb-3 text-xs font-medium uppercase tracking-widest text-sapphire-600">
        Settings
      </div>

      <h1 className="font-display mt-12 text-6xl font-bold text-sapphire-950">
        Settings
      </h1>

      <section
        aria-labelledby="goal-title"
        className="mt-12 max-w-xl border-t border-sapphire-100 pt-6"
      >
        <h2
          id="goal-title"
          className="text-xs font-medium uppercase tracking-widest text-sapphire-600"
        >
          Daily study goal
        </h2>
        <p className="mt-2 text-sm text-ink">
          How many hours you want to study each day.
        </p>

        {loading ? (
          <p className="mt-6 text-sapphire-600">Loading…</p>
        ) : (
          <form
            onSubmit={handleSave}
            className="mt-6 flex flex-wrap items-center gap-4"
          >
            <label className="flex items-center gap-3 text-sm text-ink">
              <input
                type="number"
                min={0.5}
                max={24}
                step={0.5}
                required
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className={inputClass}
              />
              hours
            </label>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-accent px-6 py-3 font-medium text-white disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save goal"}
            </button>
          </form>
        )}

        {message && <p className="mt-4 text-sm text-sapphire-600">{message}</p>}
        {error && <p className="mt-4 text-sm text-accent">{error}</p>}
      </section>

      <section
        aria-labelledby="account-title"
        className="mt-16 max-w-xl border-t border-sapphire-100 pt-6"
      >
        <h2
          id="account-title"
          className="text-xs font-medium uppercase tracking-widest text-sapphire-600"
        >
          Account
        </h2>
        <button
          type="button"
          onClick={handleSignOut}
          className="mt-6 text-sm font-medium text-sapphire-900 underline underline-offset-4"
        >
          Sign out
        </button>
      </section>
    </div>
  );
}
