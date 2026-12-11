import { supabase } from "./supabase";
import type { Subtopic } from "../types/skill";

type SubtopicRow = {
  id: string;
  skill_id: string;
  name: string;
  completed: boolean;
  position: number;
};

const columns = "id, skill_id, name, completed, position";

function toSubtopic(row: SubtopicRow): Subtopic {
  return {
    id: row.id,
    skillId: row.skill_id,
    name: row.name,
    completed: row.completed,
    position: row.position,
  };
}

export async function listSubtopics(): Promise<Subtopic[]> {
  const { data, error } = await supabase
    .from("subtopics")
    .select(columns)
    .order("position", { ascending: true });

  if (error) throw new Error(error.message);
  return (data ?? []).map(toSubtopic);
}

export async function createSubtopic(
  skillId: string,
  name: string,
  position: number,
): Promise<Subtopic> {
  const trimmed = name.trim();

  if (trimmed.length === 0 || trimmed.length > 120) {
    throw new Error("Subtopic name must be between 1 and 120 characters.");
  }

  const { data, error } = await supabase
    .from("subtopics")
    .insert({ skill_id: skillId, name: trimmed, position })
    .select(columns)
    .single();

  if (error) throw new Error(error.message);
  return toSubtopic(data);
}

export async function setSubtopicCompleted(
  id: string,
  completed: boolean,
): Promise<void> {
  const { error } = await supabase
    .from("subtopics")
    .update({ completed })
    .eq("id", id);

  if (error) throw new Error(error.message);
}

export async function deleteSubtopic(id: string): Promise<void> {
  const { error } = await supabase.from("subtopics").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// Progress is derived from subtopics, never stored separately, so it can't drift out of sync.
export function calculateProgress(subtopics: Subtopic[]): number {
  if (subtopics.length === 0) return 0;
  const done = subtopics.filter((subtopic) => subtopic.completed).length;
  return Math.round((done / subtopics.length) * 100);
}
