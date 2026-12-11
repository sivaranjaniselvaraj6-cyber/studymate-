import ContinueLearning, {
  type ActiveSkill,
} from "../components/dashboard/ContinueLearning";
import DailyProgress from "../components/dashboard/DailyProgress";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatsRow from "../components/dashboard/StatsRow";
import { useSkills } from "../hooks/useSkills";
import { useSubtopics } from "../hooks/useSubtopics";
import { calculateProgress } from "../services/subtopics";

const stats = [
  { label: "Active skills", value: "6" },
  { label: "Topics completed", value: "41" },
  { label: "Total study hours", value: "128" },
  { label: "Today", value: "63%" },
];

export default function DashboardPage() {
  const { skills, loading: skillsLoading } = useSkills();
  const { subtopics, loading: subtopicsLoading } = useSubtopics();

  const loading = skillsLoading || subtopicsLoading;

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
      hoursLeft: skill.estimatedHours ?? 0,
    };
  });

  return (
    <div className="pb-16">
      <DashboardHeader />
      <DailyProgress studiedHours={2.5} goalHours={4} />
      <StatsRow stats={stats} />
      {loading ? (
        <p className="px-10 pt-16 text-sapphire-600">Loading your skills…</p>
      ) : (
        <ContinueLearning skills={activeSkills} />
      )}
    </div>
  );
}
