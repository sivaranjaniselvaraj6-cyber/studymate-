import { formatToday, getGreeting } from "../../utils/date";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { supabase } from "../../services/supabase";
const motivation = "Keep the momentum going, one session at a time.";

export default function DashboardHeader() {
  const today = new Date();
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const full =
        (data.user?.user_metadata?.full_name as string | undefined) ?? "";
      setFirstName(full.split(" ")[0] ?? "");
    });
  }, []);
  return (
    <header className="px-10 pt-6 pb-12">
      <div className="flex items-center justify-between border-b border-sapphire-100 pb-3 text-xs font-medium uppercase tracking-widest text-sapphire-600">
        <span>Dashboard · This week</span>
        <span>{formatToday(today)}</span>
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <div>
          <h1 className="font-display text-6xl font-bold text-sapphire-950">
            {getGreeting(today)}
            {firstName ? `, ${firstName}` : ""}.
          </h1>
          <p className="mt-4 text-lg text-ink">{motivation}</p>
        </div>

        <Link
          to="/skills"
          className="rounded-full bg-accent px-6 py-3 font-medium text-white"
        >
          New skill →
        </Link>
      </div>
    </header>
  );
}
