import { useNavigate } from "react-router";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <main className="flex min-h-screen flex-col items-start justify-center p-10">
      <p className="text-sm font-medium uppercase tracking-widest text-sapphire-600">
        StudyMate
      </p>
      <blockquote className="font-display mt-6 max-w-2xl text-5xl font-bold text-sapphire-950">
        Placeholder quote, to be replaced with the curated list.
      </blockquote>
      <button
        type="button"
        onClick={() => navigate("/dashboard")}
        className="mt-10 rounded-full bg-accent px-6 py-3 font-medium text-white"
      >
        Get started
      </button>
    </main>
  );
}
