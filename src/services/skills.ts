import { supabase } from "./supabase";
import type { NewSkill, Skill } from "../types/skill";

type SkillRow = {
  id: string;
  name: string;
  description: string | null;
  estimated_hours: number | null;
  created_at: string;
};

const columns = "id, name, description, estimated_hours, created_at";

function toSkill(row: SkillRow): Skill {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    estimatedHours: row.estimated_hours,
    createdAt: row.created_at,
  };
}

export async function listSkills(): Promise<Skill[]> {
  const { data, error } = await supabase
    .from("skills")
    .select(columns)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map(toSkill);
}

export async function createSkill(input: NewSkill): Promise<Skill> {
  const name = input.name.trim();

  if (name.length === 0 || name.length > 80) {
    throw new Error("Skill name must be between 1 and 80 characters.");
  }

  const { data, error } = await supabase
    .from("skills")
    .insert({
      name,
      description: input.description?.trim() || null,
      estimated_hours: input.estimatedHours ?? null,
    })
    .select(columns)
    .single();

  if (error) throw new Error(error.message);
  return toSkill(data);
}
