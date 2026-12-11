import { useCallback, useEffect, useState } from "react";
import { listStudySessions } from "../services/studySessions";
import type { StudySession } from "../types/skill";

export function useStudySessions() {
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setSessions(await listStudySessions());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load study sessions.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { sessions, loading, error, refresh };
}
