import ContinueLearning, {
  type ActiveSkill,
} from "../components/dashboard/ContinueLearning";
import DailyProgress from "../components/dashboard/DailyProgress";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatsRow from "../components/dashboard/StatsRow";
import { useSkills } from "../hooks/useSkills";

const stats = [
  { label: "Active skills", value: "6" },
  { label: "Topics completed", value: "41" },
  { label: "Total study hours", value: "128" },
  { label: "Today", value: "63%" },
];

export default function DashboardPage() {
  const { skills, loading } = useSkills();

  // Until subtopics and sessions exist, each skill shows its estimate
  // rather than a progress figure we would have to invent.
  const activeSkills: ActiveSkill[] = skills.map((skill) => ({
    id: skill.id,
    name: skill.name,
    currentTopic: skill.description ?? "No subtopics yet",
    progress: 0,
    hoursLeft: skill.estimatedHours ?? 0,
  }));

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
