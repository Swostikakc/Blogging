import PostCard from "./PostCard";

export default function RecommendedPosts({ posts }) {
  if (posts.length === 0) return null;

  return (
    <section className="px-6 py-16 max-w-2xl mx-auto">
      <h2 className="font-display text-3xl font-semibold mb-8">
        Recommended for You
      </h2>
      <div>
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}
