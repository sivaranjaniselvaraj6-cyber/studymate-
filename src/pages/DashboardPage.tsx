import DailyProgress from "../components/dashboard/DailyProgress";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatsRow from "../components/dashboard/StatsRow";

const stats = [
  { label: "Active skills", value: "6" },
  { label: "Topics completed", value: "41" },
  { label: "Total study hours", value: "128" },
  { label: "Today", value: "63%" },
];

export default function DashboardPage() {
  return (
    <div className="pb-16">
      <DashboardHeader />
      <DailyProgress studiedHours={2.5} goalHours={4} />
      <StatsRow stats={stats} />
    </div>
  );
}
