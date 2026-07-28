import AnimatedCounter from "./AnimatedCounter";

export default function StatsBar({ postCount, authorCount, topicCount }) {
  const stats = [
    { label: "Stories Published", value: postCount },
    { label: "Writers", value: authorCount },
    { label: "Topics", value: topicCount },
  ];

  return (
    <section className="bg-ink text-paper px-6 py-8">
      <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4 text-center">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-display text-3xl md:text-4xl font-semibold text-mustard">
              <AnimatedCounter value={stat.value} />
            </p>
            <p className="font-mono text-xs uppercase tracking-wide text-paper/60 mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
