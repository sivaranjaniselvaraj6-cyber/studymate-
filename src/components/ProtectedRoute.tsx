import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router";
import { supabase } from "../services/supabase";

type Props = {
  children: ReactNode;
};

export default function ProtectedRoute({ children }: Props) {
  const [status, setStatus] = useState<"loading" | "signed-in" | "signed-out">(
    "loading",
  );

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setStatus(data.session ? "signed-in" : "signed-out");
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setStatus(session ? "signed-in" : "signed-out");
      },
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  if (status === "loading") {
    return (
      <main className="flex min-h-screen items-center justify-center text-sapphire-600">
        Loading…
      </main>
    );
  }

  if (status === "signed-out") {
    return <Navigate to="/signin" replace />;
  }

  return <>{children}</>;
}
