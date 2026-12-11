import { useEffect, useState } from "react";
import ContinueLearning, {
  type ActiveSkill,
} from "../components/dashboard/ContinueLearning";
import DailyProgress from "../components/dashboard/DailyProgress";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatsRow from "../components/dashboard/StatsRow";
import { useSkills } from "../hooks/useSkills";
import { useStudySessions } from "../hooks/useStudySessions";
import { useSubtopics } from "../hooks/useSubtopics";
import { calculateProgress } from "../services/subtopics";
import {
  DEFAULT_DAILY_GOAL_HOURS,
  getDailyGoalHours,
} from "../services/settings";
import {
  hoursRemaining,
  secondsToHours,
  totalSecondsForSkill,
  totalSecondsToday,
} from "../utils/studyTime";

export default function DashboardPage() {
  const { skills, loading: skillsLoading } = useSkills();
  const { subtopics, loading: subtopicsLoading } = useSubtopics();
  const { sessions, loading: sessionsLoading } = useStudySessions();
  const [goalHours, setGoalHours] = useState(DEFAULT_DAILY_GOAL_HOURS);

  useEffect(() => {
    getDailyGoalHours()
      .then(setGoalHours)
      .catch(() => {
        // Keep the default goal if settings can't be loaded.
      });
  }, []);

  const loading = skillsLoading || subtopicsLoading || sessionsLoading;

  const todaySeconds = totalSecondsToday(sessions);
  const todayHours = secondsToHours(todaySeconds);
  const todayPercent = Math.min(
    100,
    Math.round((todayHours / goalHours) * 100),
  );

  const totalHours = secondsToHours(
    sessions.reduce((sum, s) => sum + s.durationSeconds, 0),
  );
  const completedTopics = subtopics.filter((s) => s.completed).length;

  const stats = [
    { label: "Active skills", value: String(skills.length) },
    { label: "Topics completed", value: String(completedTopics) },
    { label: "Total study hours", value: totalHours.toFixed(1) },
    { label: "Today", value: `${todayPercent}%` },
  ];

  const activeSkills: ActiveSkill[] = skills.map((skill) => {
    const mine = subtopics.filter((s) => s.skillId === skill.id);
    const next = mine.find((s) => !s.completed);

    return {
      id: skill.id,
      name: skill.name,
      currentTopic: next
        ? next.name
        : mine.length === 0
          ? "No subtopics yet"
          : "All subtopics done",
      progress: calculateProgress(mine),
      hoursLeft: hoursRemaining(
        skill.estimatedHours,
        totalSecondsForSkill(sessions, skill.id),
      ),
    };
  });

  return (
    <div className="pb-16">
      <DashboardHeader />
      <DailyProgress studiedHours={todayHours} goalHours={goalHours} />
      <StatsRow stats={stats} />
      {loading ? (
        <p className="px-10 pt-16 text-sapphire-600">Loading your dashboard…</p>
      ) : (
        <ContinueLearning skills={activeSkills} />
      )}
    </div>
  );
}
