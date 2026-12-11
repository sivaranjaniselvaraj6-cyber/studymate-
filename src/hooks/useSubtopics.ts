import { useCallback, useEffect, useState } from "react";
import {
  createSubtopic,
  deleteSubtopic,
  listSubtopics,
  setSubtopicCompleted,
} from "../services/subtopics";
import type { Subtopic } from "../types/skill";

export function useSubtopics() {
  const [subtopics, setSubtopics] = useState<Subtopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setSubtopics(await listSubtopics());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load subtopics.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(
    async (skillId: string, name: string) => {
      const position = subtopics.filter((s) => s.skillId === skillId).length;
      const created = await createSubtopic(skillId, name, position);
      setSubtopics((current) => [...current, created]);
    },
    [subtopics],
  );

  const toggle = useCallback(async (id: string, completed: boolean) => {
    setSubtopics((current) =>
      current.map((s) => (s.id === id ? { ...s, completed } : s)),
    );
    try {
      await setSubtopicCompleted(id, completed);
    } catch {
      // Roll back the optimistic change if the save fails.
      setSubtopics((current) =>
        current.map((s) => (s.id === id ? { ...s, completed: !completed } : s)),
      );
    }
  }, []);

  const remove = useCallback(async (id: string) => {
    await deleteSubtopic(id);
    setSubtopics((current) => current.filter((s) => s.id !== id));
  }, []);

  return { subtopics, loading, error, add, toggle, remove };
}
