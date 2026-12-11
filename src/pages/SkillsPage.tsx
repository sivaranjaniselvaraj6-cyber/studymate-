import { useState } from "react";
import SkillForm from "../components/skills/SkillForm";
import { useSkills } from "../hooks/useSkills";

export default function SkillsPage() {
  const { skills, loading, error, add } = useSkills();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="px-10 pt-6 pb-16">
      <div className="flex items-center justify-between border-b border-sapphire-100 pb-3 text-xs font-medium uppercase tracking-widest text-sapphire-600">
        <span>My skills</span>
        <span>{skills.length} total</span>
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
        <h1 className="font-display text-6xl font-bold text-sapphire-950">
          Skills
        </h1>
        {!showForm && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="rounded-full bg-accent px-6 py-3 font-medium text-white"
          >
            New skill →
          </button>
        )}
      </div>

      {showForm && (
        <div className="mt-12">
          <SkillForm
            onSubmit={async (input) => {
              await add(input);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      <section aria-label="Your skills" className="mt-16">
        {loading && <p className="text-sapphire-600">Loading your skills…</p>}

        {!loading && error && <p className="text-sm text-accent">{error}</p>}

        {!loading && !error && skills.length === 0 && (
          <p className="text-ink">
            No skills yet. Add your first one to start planning.
          </p>
        )}

        {!loading && !error && skills.length > 0 && (
          <ul className="divide-y divide-sapphire-100 border-t border-sapphire-100">
            {skills.map((skill) => (
              <li
                key={skill.id}
                className="flex flex-wrap items-baseline justify-between gap-4 py-6"
              >
                <div className="min-w-0">
                  <p className="font-display text-2xl font-bold text-sapphire-950">
                    {skill.name}
                  </p>
                  {skill.description && (
                    <p className="mt-1 max-w-xl text-sm text-ink">
                      {skill.description}
                    </p>
                  )}
                </div>
                {skill.estimatedHours !== null && (
                  <p className="text-sm text-sapphire-600">
                    {skill.estimatedHours} h estimated
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
