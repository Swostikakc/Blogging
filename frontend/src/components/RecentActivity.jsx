import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import FadeIn from "./FadeIn";

export default function RecentActivity({ posts }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivity = async () => {
      if (posts.length === 0) {
        setLoading(false);
        return;
      }
      try {
        const results = await Promise.all(
          posts.slice(0, 5).map((post) =>
            api
              .get(`/comments/${post._id}`)
              .then((res) => res.data.data.map((c) => ({ ...c, post })))
              .catch(() => []),
          ),
        );
        const merged = results
          .flat()
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 4);
        setComments(merged);
      } finally {
        setLoading(false);
      }
    };
    fetchActivity();
  }, [posts]);

  if (loading || comments.length === 0) return null;

  return (
    <section className="px-6 py-20 max-w-2xl mx-auto">
      <FadeIn>
        <h2 className="font-display text-3xl font-semibold mb-8">
          Community Activity
        </h2>
      </FadeIn>

      <div className="space-y-4">
        {comments.map((comment, i) => (
          <FadeIn key={comment._id} className={`delay-${(i % 3) + 1}`}>
            <Link
              to={`/posts/${comment.post._id}`}
              className="block border border-hairline rounded-sm p-4 hover:border-mustard transition-colors"
            >
              <p className="text-sm text-ink/80">
                <span className="font-semibold">
                  {comment.author?.name || "Someone"}
                </span>{" "}
                commented on{" "}
                <span className="text-mustard">"{comment.post.title}"</span>
              </p>
              <p className="text-ink/50 text-sm mt-1 italic line-clamp-1">
                "{comment.content}"
              </p>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
