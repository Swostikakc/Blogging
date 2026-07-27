import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import RichTextEditor from "../components/RichTextEditor";
import ImageUpload from "../components/ImageUpload";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState("draft");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.get(`/posts/${id}`);
        const post = res.data.data;
        setTitle(post.title);
        setContent(post.content);
        setTags((post.tags || []).join(", "));
        setImageUrl(post.imageUrl || "");
        setStatus(post.status);
      } catch (err) {
        console.error(err);
        setError("Failed to load post");
      } finally {
        setFetching(false);
      }
    };
    fetchPost();
  }, [id]);

  const submitUpdate = async () => {
    setError("");
    setLoading(true);
    try {
      await api.put(`/posts/${id}`, {
        title,
        content,
        status,
        imageUrl,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });
      navigate(`/posts/${id}`);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to update post");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <p className="text-center py-10 text-ink/50">Loading post...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="font-display text-2xl font-semibold mb-6">Edit Post</h1>

      {error && (
        <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">
          {error}
        </p>
      )}

      <span className="inline-block bg-hairline text-ink/60 text-xs px-2 py-1 rounded mb-4 font-mono">
        Current status: {status}
      </span>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border rounded px-3 py-2 mb-4 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-mustard"
      />

      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="w-full border rounded px-3 py-2 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-mustard"
      />

      <ImageUpload value={imageUrl} onChange={setImageUrl} />

      <RichTextEditor value={content} onChange={setContent} />

      <div className="flex gap-3 mt-6">
        <button
          onClick={submitUpdate}
          disabled={loading}
          className="px-6 py-3 bg-ink text-paper rounded-sm font-mono text-sm hover:bg-mustard transition-colors disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
