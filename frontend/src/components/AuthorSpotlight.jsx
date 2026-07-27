import { Link } from "react-router-dom";

export default function AuthorSpotlight({ author, postCount, latestPost }) {
  if (!author) return null;

  return (
    <section className="px-6 py-16 bg-ink text-paper">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-mustard mb-4">
          Author Spotlight
        </p>
        <div className="w-16 h-16 rounded-full bg-mustard mx-auto mb-4 flex items-center justify-center font-display text-2xl">
          {author.name.charAt(0).toUpperCase()}
        </div>
        <h2 className="font-display text-3xl font-semibold mb-2">
          {author.name}
        </h2>
        <p className="text-paper/60 text-sm mb-6">
          {postCount} {postCount === 1 ? "story" : "stories"} published
        </p>
        {latestPost && (
          <Link
            to={`/posts/${latestPost._id}`}
            className="inline-block border border-paper/30 px-5 py-2 rounded-sm text-sm hover:bg-paper hover:text-ink transition-colors"
          >
            Read their latest: "{latestPost.title}"
          </Link>
        )}
      </div>
    </section>
  );
}
