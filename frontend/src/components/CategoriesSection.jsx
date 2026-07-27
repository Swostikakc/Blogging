export default function CategoriesSection({
  categories,
  activeCategory,
  onSelect,
}) {
  if (categories.length === 0) return null;

  return (
    <section className="px-6 py-10 bg-white border-y border-hairline">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-2xl font-semibold mb-4">
          Browse by Category
        </h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onSelect(null)}
            className={`font-mono text-xs px-4 py-2 rounded-full border transition-colors ${
              !activeCategory
                ? "bg-ink text-paper border-ink"
                : "border-hairline text-ink/60 hover:border-ink"
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelect(cat)}
              className={`font-mono text-xs px-4 py-2 rounded-full border transition-colors ${
                activeCategory === cat
                  ? "bg-mustard text-paper border-mustard"
                  : "border-hairline text-ink/60 hover:border-mustard"
              }`}
            >
              #{cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
