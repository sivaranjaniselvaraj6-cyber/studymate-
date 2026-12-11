export type ActiveSkill = {
  id: string;
  name: string;
  currentTopic: string;
  progress: number;
  hoursLeft: number;
};

type Props = {
  skills: ActiveSkill[];
};

export default function ContinueLearning({ skills }: Props) {
  return (
    <section aria-labelledby="continue-learning-title" className="px-10 pt-16">
      <div className="flex items-baseline justify-between border-t border-sapphire-100 pt-6">
        <h2
          id="continue-learning-title"
          className="text-xs font-medium uppercase tracking-widest text-sapphire-600"
        >
          Continue learning
        </h2>
        <span className="text-sm text-sapphire-600">
          {skills.length} active
        </span>
      </div>

      {skills.length === 0 ? (
        <p className="mt-8 text-ink">
          No skills yet. Add one to start tracking your progress.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-sapphire-100">
          {skills.map((skill) => (
            <li
              key={skill.id}
              className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between"
            >
              <div className="min-w-0 flex-1">
                <p className="font-display text-2xl font-bold text-sapphire-950">
                  {skill.name}
                </p>
                <p className="mt-1 text-sm text-ink">
                  Next: {skill.currentTopic}
                </p>

                <div className="mt-4 flex items-center gap-4">
                  <div
                    role="progressbar"
                    aria-label={`${skill.name} progress`}
                    aria-valuenow={skill.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-1.5 max-w-xs flex-1 overflow-hidden rounded-full bg-sapphire-100"
                  >
                    <div
                      className="h-full rounded-full bg-sapphire-800"
                      style={{ width: `${skill.progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-sapphire-600">
                    {skill.progress}% · {skill.hoursLeft}h left
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="shrink-0 rounded-full border border-accent px-5 py-2 text-sm font-medium text-accent hover:bg-accent hover:text-white"
              >
                Continue
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
