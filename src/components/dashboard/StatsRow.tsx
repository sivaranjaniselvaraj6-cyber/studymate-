type Stat = {
  label: string;
  value: string;
};

type Props = {
  stats: Stat[];
};

export default function StatsRow({ stats }: Props) {
  return (
    <section aria-label="Overview" className="px-10 pt-12">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-sapphire-100 pt-6 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="text-xs font-medium uppercase tracking-widest text-sapphire-600">
              {stat.label}
            </dt>
            <dd className="font-display mt-2 text-3xl font-bold text-sapphire-950">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
