import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  const getPreview = (html, maxLength = 140) => {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    const text = temp.textContent || temp.innerText || "";
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  return (
    <Link
      to={`/posts/${post._id}`}
      className="group block border-b border-hairline pb-6 mb-6 last:border-none overflow-hidden"
    >
      <div className="img-zoom rounded-sm mb-3">
        <img
          src={
            post.imageUrl ||
            "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop"
          }
          alt={post.title}
          className="w-full h-40 object-cover"
          onError={(e) => (e.target.style.display = "none")}
        />
      </div>

      <p className="font-mono text-xs text-ink/50 mb-2 uppercase tracking-wide">
        {new Date(post.createdAt).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
        {" · "}
        {post.author?.name || "Unknown"}
      </p>
      <h2 className="font-display text-2xl font-semibold text-ink mb-2 group-hover:text-mustard transition-colors">
        {post.title}
      </h2>
      <p className="text-ink/70 text-sm leading-relaxed break-words">
        {getPreview(post.content)}
      </p>
      {post.tags?.length > 0 && (
        <div className="flex gap-2 mt-3">
          {post.tags.map((tag) => (
            <span key={tag} className="font-mono text-xs text-mustard">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
