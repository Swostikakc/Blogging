import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";

export default function PopularTopics({ posts }) {
  const tagCounts = {};
  posts.forEach((p) => {
    (p.tags || []).forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });

  const tags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);

  if (tags.length === 0) return null;

  const maxCount = tags[0][1];

  const sizeFor = (count) => {
    const ratio = count / maxCount;
    if (ratio > 0.75) return "text-3xl";
    if (ratio > 0.5) return "text-2xl";
    if (ratio > 0.25) return "text-xl";
    return "text-base";
  };

  return (
    <section className="px-6 py-20 bg-white border-y border-hairline">
      <div className="max-w-3xl mx-auto text-center">
        <FadeIn>
          <h2 className="font-display text-3xl font-semibold mb-10">
            Explore Topics
          </h2>
        </FadeIn>
        <FadeIn>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
            {tags.map(([tag, count]) => (
              <Link
                key={tag}
                to={`/blog?tag=${tag}`}
                className={`font-display font-semibold text-ink/70 hover:text-mustard transition-colors ${sizeFor(count)}`}
              >
                {tag}
              </Link>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
