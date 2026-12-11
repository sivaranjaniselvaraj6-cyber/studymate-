import { useCallback, useEffect, useState } from "react";
import { createSkill, listSkills } from "../services/skills";
import type { NewSkill, Skill } from "../types/skill";

export function useSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setSkills(await listSkills());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load your skills.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (input: NewSkill) => {
    const skill = await createSkill(input);
    setSkills((current) => [skill, ...current]);
    return skill;
  }, []);

  return { skills, loading, error, refresh, add };
}
