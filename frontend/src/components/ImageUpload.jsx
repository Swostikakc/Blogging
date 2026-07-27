import { useState } from "react";
import api from "../services/api";

export default function ImageUpload({ value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError("");
    setUploading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      onChange(res.data.data.imageUrl);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">Featured Image</label>

      {value && (
        <div className="img-zoom rounded-sm mb-3">
          <img src={value} alt="Preview" className="w-full h-48 object-cover" />
        </div>
      )}

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={uploading}
        className="w-full text-sm border border-hairline rounded-sm px-3 py-2 file:mr-3 file:py-1.5 file:px-3 file:rounded-sm file:border-0 file:bg-ink file:text-paper file:font-mono file:text-xs hover:file:bg-mustard file:cursor-pointer cursor-pointer"
      />

      {uploading && (
        <p className="text-mustard text-xs mt-2 font-mono">Uploading...</p>
      )}
      {error && <p className="text-rust text-xs mt-2">{error}</p>}
    </div>
  );
}
