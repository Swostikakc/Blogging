import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import RichTextEditor from "../components/RichTextEditor";
import ImageUpload from "../components/ImageUpload";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitPost = async () => {
    setError("");

    if (!title.trim() || !content.trim() || content === "<p><br></p>") {
      setError("Title and content are required");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/posts", {
        title,
        content,
        status: "draft",
        imageUrl,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });
      navigate(`/posts/${res.data.data._id}`);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="font-display text-2xl font-semibold mb-6">
        Write a New Post
      </h1>

      {error && (
        <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">
          {error}
        </p>
      )}

      <input
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border rounded px-3 py-2 mb-4 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-mustard"
      />

      <input
        type="text"
        placeholder="Tags (comma separated, e.g. tech, life)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="w-full border rounded px-3 py-2 mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-mustard"
      />

      <ImageUpload value={imageUrl} onChange={setImageUrl} />

      <RichTextEditor value={content} onChange={setContent} />

      <div className="flex gap-3 mt-6">
        <button
          onClick={submitPost}
          disabled={loading}
          className="px-6 py-3 bg-ink text-paper rounded-sm font-mono text-sm hover:bg-mustard transition-colors disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save as Draft"}
        </button>
      </div>
      <p className="text-ink/50 text-xs mt-3 font-mono">
        You can publish it from the post page once it's saved.
      </p>
    </div>
  );
}
