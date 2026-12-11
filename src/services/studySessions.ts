import { supabase } from "./supabase";
import type { NewStudySession, StudySession } from "../types/skill";

type StudySessionRow = {
  id: string;
  skill_id: string | null;
  subtopic_id: string | null;
  duration_seconds: number;
  started_at: string;
  ended_at: string;
};

const columns =
  "id, skill_id, subtopic_id, duration_seconds, started_at, ended_at";

function toSession(row: StudySessionRow): StudySession {
  return {
    id: row.id,
    skillId: row.skill_id,
    subtopicId: row.subtopic_id,
    durationSeconds: row.duration_seconds,
    startedAt: row.started_at,
    endedAt: row.ended_at,
  };
}

export async function listStudySessions(): Promise<StudySession[]> {
  const { data, error } = await supabase
    .from("study_sessions")
    .select(columns)
    .order("started_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []).map(toSession);
}

export async function saveStudySession(
  input: NewStudySession,
): Promise<StudySession> {
  const durationSeconds = Math.round(input.durationSeconds);

  if (durationSeconds <= 0) {
    throw new Error("A session must be at least one second long.");
  }

  if (input.endedAt < input.startedAt) {
    throw new Error("A session cannot end before it starts.");
  }

  const { data, error } = await supabase
    .from("study_sessions")
    .insert({
      skill_id: input.skillId ?? null,
      subtopic_id: input.subtopicId ?? null,
      duration_seconds: durationSeconds,
      started_at: input.startedAt.toISOString(),
      ended_at: input.endedAt.toISOString(),
    })
    .select(columns)
    .single();

  if (error) throw new Error(error.message);
  return toSession(data);
}
