import { NavLink, useNavigate } from "react-router";
import { signOut } from "../../services/auth";

const navItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/skills", label: "My Skills" },
  { to: "/planner", label: "Study Planner" },
  { to: "/timer", label: "Focus Timer" },
  { to: "/analytics", label: "Progress & Analytics" },
  { to: "/history", label: "History" },
  { to: "/settings", label: "Settings" },
  { to: "/assistant", label: "Study Assistant" },
];

export default function Sidebar() {
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate("/signin", { replace: true });
  }

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-sapphire-100 bg-sapphire-950 p-6 text-sapphire-100">
      <p className="font-display text-2xl font-bold text-white">StudyMate</p>

      <nav className="mt-10 flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm transition-colors ${
                isActive
                  ? "bg-sapphire-800 text-white"
                  : "text-sapphire-300 hover:text-white"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={handleSignOut}
        className="mt-auto rounded-lg px-3 py-2 text-left text-sm text-sapphire-300 hover:text-white"
      >
        Sign out
      </button>
    </aside>
  );
}
