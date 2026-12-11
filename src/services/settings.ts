import { supabase } from "./supabase";

export const DEFAULT_DAILY_GOAL_HOURS = 4;

export async function getDailyGoalHours(): Promise<number> {
  const { data, error } = await supabase
    .from("user_settings")
    .select("daily_goal_hours")
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? Number(data.daily_goal_hours) : DEFAULT_DAILY_GOAL_HOURS;
}

export async function saveDailyGoalHours(hours: number): Promise<void> {
  if (!Number.isFinite(hours) || hours < 0.5 || hours > 24) {
    throw new Error("Daily goal must be between 0.5 and 24 hours.");
  }

  const { error } = await supabase
    .from("user_settings")
    .upsert({ daily_goal_hours: hours, updated_at: new Date().toISOString() });

  if (error) throw new Error(error.message);
}
