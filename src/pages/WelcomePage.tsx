import { useMemo } from "react";
import { useNavigate } from "react-router";
import { randomQuote } from "../utils/quotes";

export default function WelcomePage() {
  const navigate = useNavigate();
  // Chosen once per visit, so the quote doesn't change while the page is open.
  const quote = useMemo(() => randomQuote(), []);

  return (
    <main className="flex min-h-screen flex-col items-start justify-center p-10">
      <p className="text-sm font-medium uppercase tracking-widest text-sapphire-600">
        StudyMate
      </p>
      <blockquote className="mt-6 max-w-3xl">
        <p className="font-display text-5xl font-bold leading-tight text-sapphire-950">
          “{quote.text}”
        </p>
        <footer className="mt-6 text-sm text-sapphire-600">
          {quote.author}
        </footer>
      </blockquote>
      <button
        type="button"
        onClick={() => navigate("/dashboard")}
        className="mt-12 rounded-full bg-accent px-6 py-3 font-medium text-white"
      >
        Get started
      </button>
    </main>
  );
}
