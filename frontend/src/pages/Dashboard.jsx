import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [publishingId, setPublishingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyPosts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/posts/user/me");
        setPosts(res.data.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load your posts");
      } finally {
        setLoading(false);
      }
    };
    fetchMyPosts();
  }, []);

  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    setDeletingId(postId);
    try {
      await api.delete(`/posts/${postId}`);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch (err) {
      console.error(err);
      setError("Failed to delete post");
    } finally {
      setDeletingId(null);
    }
  };

  const togglePublish = async (post) => {
    const newStatus = post.status === "published" ? "draft" : "published";
    setPublishingId(post._id);
    try {
      const res = await api.put(`/posts/${post._id}`, { status: newStatus });
      setPosts((prev) =>
        prev.map((p) => (p._id === post._id ? res.data.data : p)),
      );
    } catch (err) {
      console.error(err);
      setError("Failed to update post status");
    } finally {
      setPublishingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-10 flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">My Posts</h1>
          <p className="text-ink/50 text-sm mt-1">
            Manage your drafts and published stories
          </p>
        </div>
        <Link
          to="/create"
          className="px-4 py-2 bg-ink/5 text-ink border border-ink/20 rounded-full hover:bg-ink hover:text-paper hover:border-ink transition-all font-semibold"
        >
          Write New Post
        </Link>
      </div>

      {error && (
        <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">
          {error}
        </p>
      )}

      {loading && <p className="text-ink/50">Loading your posts...</p>}

      {!loading && posts.length === 0 && (
        <p className="text-ink/50">
          You haven't written any posts yet.{" "}
          <Link to="/create" className="text-mustard hover:underline">
            Create your first one
          </Link>
          .
        </p>
      )}

      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post._id}
            className="bg-white border border-hairline rounded-sm p-5 flex justify-between items-center flex-wrap gap-4"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <h2
                  onClick={() => navigate(`/posts/${post._id}`)}
                  className="font-display text-lg font-semibold text-ink truncate cursor-pointer hover:text-mustard transition-colors"
                >
                  {post.title}
                </h2>
                <span
                  className={`font-mono text-xs px-2 py-0.5 rounded shrink-0 ${
                    post.status === "published"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {post.status}
                </span>
              </div>
              <p className="font-mono text-xs text-ink/40">
                Last updated {new Date(post.updatedAt).toLocaleDateString()}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0 font-mono text-xs">
              <button
                onClick={() => togglePublish(post)}
                disabled={publishingId === post._id}
                className="glow-btn px-4 py-2 bg-mustard/10 text-mustard border border-mustard/30 rounded-full hover:bg-mustard hover:text-paper hover:border-mustard transition-all disabled:opacity-50 font-semibold"
              >
                {publishingId === post._id
                  ? "Updating..."
                  : post.status === "published"
                    ? "Unpublish"
                    : "Publish"}
              </button>
              <Link
                to={`/edit/${post._id}`}
                className="px-4 py-2 bg-ink/5 text-ink border border-ink/20 rounded-full hover:bg-ink hover:text-paper hover:border-ink transition-all font-semibold"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(post._id)}
                disabled={deletingId === post._id}
                className="px-4 py-2 bg-rust/10 text-rust border border-rust/30 rounded-full hover:bg-rust hover:text-paper hover:border-rust transition-all disabled:opacity-50 font-semibold"
              >
                {deletingId === post._id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
