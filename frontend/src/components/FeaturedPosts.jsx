import { Link } from "react-router-dom";
import FadeIn from "./FadeIn";

const gradients = [
  "from-ink to-mustard",
  "from-rust to-ink",
  "from-mustard to-rust",
];

function stripHtml(html) {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  return temp.textContent || "";
}

export default function FeaturedPosts({ posts }) {
  if (posts.length === 0) return null;

  return (
    <section id="featured" className="px-6 py-16 max-w-5xl mx-auto">
      <FadeIn>
        <h2 className="font-display text-3xl font-semibold mb-8">
          Featured Stories
        </h2>
      </FadeIn>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <FadeIn key={post._id} className={`delay-${i + 1}`}>
            <Link
              to={`/posts/${post._id}`}
              className="tilt-card group block border border-hairline rounded-sm overflow-hidden bg-white h-full"
            >
              {post.imageUrl ? (
                <div className="img-zoom h-32">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="h-full w-full object-cover"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                </div>
              ) : (
                <div
                  className={`h-32 bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center`}
                >
                  <span className="font-display text-4xl text-paper/90">
                    {post.title.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div className="p-4">
                <p className="font-mono text-xs text-ink/50 mb-1">
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
                <h3 className="font-display text-lg font-semibold group-hover:text-mustard transition-colors">
                  {post.title}
                </h3>
                <p className="text-ink/60 text-sm mt-1 line-clamp-2">
                  {stripHtml(post.content).slice(0, 90)}...
                </p>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
