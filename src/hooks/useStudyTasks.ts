import { useCallback, useEffect, useState } from "react";
import {
  createStudyTask,
  deleteStudyTask,
  listStudyTasks,
  setStudyTaskCompleted,
} from "../services/studyTasks";
import type { NewStudyTask, StudyTask } from "../types/skill";

export function useStudyTasks() {
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setTasks(await listStudyTasks());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load your tasks.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (input: NewStudyTask) => {
    const task = await createStudyTask(input);
    setTasks((current) => [...current, task]);
    return task;
  }, []);

  const toggle = useCallback(async (id: string, completed: boolean) => {
    const updated = await setStudyTaskCompleted(id, completed);
    setTasks((current) => current.map((t) => (t.id === id ? updated : t)));
  }, []);

  const remove = useCallback(async (id: string) => {
    await deleteStudyTask(id);
    setTasks((current) => current.filter((t) => t.id !== id));
  }, []);

  return { tasks, loading, error, add, toggle, remove };
}
