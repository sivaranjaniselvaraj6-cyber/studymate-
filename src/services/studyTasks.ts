import { supabase } from "./supabase";
import type { NewStudyTask, StudyTask } from "../types/skill";

type StudyTaskRow = {
  id: string;
  skill_id: string | null;
  title: string;
  scheduled_date: string;
  planned_minutes: number;
  priority: "low" | "medium" | "high";
  completed: boolean;
  completed_at: string | null;
};

const columns =
  "id, skill_id, title, scheduled_date, planned_minutes, priority, completed, completed_at";

function toTask(row: StudyTaskRow): StudyTask {
  return {
    id: row.id,
    skillId: row.skill_id,
    title: row.title,
    scheduledDate: row.scheduled_date,
    plannedMinutes: row.planned_minutes,
    priority: row.priority,
    completed: row.completed,
    completedAt: row.completed_at,
  };
}

export async function listStudyTasks(): Promise<StudyTask[]> {
  const { data, error } = await supabase
    .from("study_tasks")
    .select(columns)
    .order("scheduled_date", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);
  return (data ?? []).map(toTask);
}

export async function createStudyTask(input: NewStudyTask): Promise<StudyTask> {
  const title = input.title.trim();

  if (title.length === 0 || title.length > 120) {
    throw new Error("Task title must be between 1 and 120 characters.");
  }

  const { data, error } = await supabase
    .from("study_tasks")
    .insert({
      title,
      scheduled_date: input.scheduledDate,
      planned_minutes: input.plannedMinutes,
      priority: input.priority,
      skill_id: input.skillId ?? null,
    })
    .select(columns)
    .single();

  if (error) throw new Error(error.message);
  return toTask(data);
}

export async function setStudyTaskCompleted(
  id: string,
  completed: boolean,
): Promise<StudyTask> {
  const { data, error } = await supabase
    .from("study_tasks")
    .update({
      completed,
      completed_at: completed ? new Date().toISOString() : null,
    })
    .eq("id", id)
    .select(columns)
    .single();

  if (error) throw new Error(error.message);
  return toTask(data);
}

export async function deleteStudyTask(id: string): Promise<void> {
  const { error } = await supabase.from("study_tasks").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
