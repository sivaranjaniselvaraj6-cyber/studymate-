import DailyProgress from "../components/dashboard/DailyProgress";
import DashboardHeader from "../components/dashboard/DashboardHeader";

export default function DashboardPage() {
  return (
    <div className="pb-16">
      <DashboardHeader />
      <DailyProgress studiedHours={2.5} goalHours={4} />
    </div>
  );
}
