import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { getSession, signIn, signUp } from "../services/auth";
export default function SignInPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  useEffect(() => {
    getSession().then((session) => {
      if (session) navigate("/welcome", { replace: true });
    });
  }, [navigate]);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "signin") {
        await signIn(email, password);
      } else {
        await signUp(email, password, name);
      }
      navigate("/welcome");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  const isSignIn = mode === "signin";

  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-sm">
        <p className="text-sm font-medium uppercase tracking-widest text-sapphire-600">
          StudyMate
        </p>
        <h1 className="font-display mt-4 text-4xl font-bold text-sapphire-950">
          {isSignIn ? "Sign in" : "Create account"}
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          {!isSignIn && (
            <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
              Name
              <input
                type="text"
                required
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 font-normal focus:border-sapphire-600 focus:outline-none"
              />
            </label>
          )}
          <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 font-normal focus:border-sapphire-600 focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-ink">
            Password
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-sapphire-100 bg-white px-3 py-2.5 font-normal focus:border-sapphire-600 focus:outline-none"
            />
          </label>

          {error && <p className="text-sm text-accent">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-full bg-accent px-6 py-3 font-medium text-white disabled:opacity-60"
          >
            {loading ? "Please wait…" : isSignIn ? "Sign in" : "Create account"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setMode(isSignIn ? "signup" : "signin");
            setError(null);
          }}
          className="mt-6 text-sm text-sapphire-600 underline underline-offset-4"
        >
          {isSignIn
            ? "New here? Create an account"
            : "Already have an account? Sign in"}
        </button>
      </div>
    </main>
  );
}
