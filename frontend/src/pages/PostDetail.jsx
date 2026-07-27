import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import CommentSection from "../components/CommentSection";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get(`/posts/${id}`);
        setPost(res.data.data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load post");
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    setDeleting(true);
    try {
      await api.delete(`/posts/${id}`);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to delete post");
      setDeleting(false);
    }
  };

  const togglePublish = async () => {
    const newStatus = post.status === "published" ? "draft" : "published";
    setPublishing(true);
    try {
      const res = await api.put(`/posts/${id}`, { status: newStatus });
      setPost(res.data.data);
    } catch (err) {
      console.error(err);
      setError("Failed to update post status");
    } finally {
      setPublishing(false);
    }
  };

  if (loading) {
    return <p className="text-center py-10 text-ink/50">Loading post...</p>;
  }

  if (error) {
    return <p className="text-center py-10 text-rust">{error}</p>;
  }

  if (!post) return null;

  const isAuthor = user && post.author?._id === user._id;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {post.status === "draft" && (
        <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-medium px-2 py-1 rounded mb-4 font-mono">
          Draft (not published)
        </span>
      )}

      {post.imageUrl && (
        <div className="img-zoom relative -mx-4 md:-mx-8 h-72 md:h-96 mb-8 rounded-sm">
          <div
            className="h-full bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(27,31,59,0.2), rgba(27,31,59,0.7)), url('${post.imageUrl}')`,
            }}
          >
            <div className="absolute bottom-0 left-0 p-6 md:p-10">
              <h1 className="font-display text-3xl md:text-5xl font-semibold text-paper leading-tight">
                {post.title}
              </h1>
            </div>
          </div>
        </div>
      )}
      {!post.imageUrl && (
        <h1 className="font-display text-4xl font-semibold mb-2">
          {post.title}
        </h1>
      )}

      <div className="flex justify-between items-center text-sm text-ink/50 mb-6 flex-wrap gap-2">
        <span>
          By {post.author?.name || "Unknown"} ·{" "}
          {new Date(post.createdAt).toLocaleDateString()}
        </span>

        {isAuthor && (
          <div className="flex gap-3 font-mono text-xs">
            <button
              onClick={togglePublish}
              disabled={publishing}
              className="text-mustard hover:underline disabled:opacity-50"
            >
              {publishing
                ? "Updating..."
                : post.status === "published"
                  ? "Unpublish"
                  : "Publish"}
            </button>
            <Link to={`/edit/${post._id}`} className="text-ink hover:underline">
              Edit
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="text-rust hover:underline disabled:opacity-50"
            >
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      </div>

      {post.tags?.length > 0 && (
        <div className="flex gap-2 mb-6">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="bg-hairline text-ink/60 text-xs px-2 py-1 rounded font-mono"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div
        className="prose max-w-none mb-10 drop-cap leading-relaxed"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <hr className="mb-8 border-hairline" />

      <CommentSection postId={post._id} />
    </div>
  );
}
