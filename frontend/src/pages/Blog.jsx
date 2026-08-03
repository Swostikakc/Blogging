import { useEffect, useState, useMemo } from "react";
import api from "../services/api";
import SearchBar from "../components/SearchBar";
import CategoriesSection from "../components/CategoriesSection";
import PostCard from "../components/PostCard";
import PostCardSkeleton from "../components/PostCardSkeleton";
import FadeIn from "../components/FadeIn";

function stripHtml(html) {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  return (temp.textContent || "").toLowerCase();
}

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/posts");
        setPosts(res.data.data.posts);
      } catch (err) {
        console.error(err);
        setError("Failed to load posts");
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const categories = useMemo(() => {
    const tagSet = new Set();
    posts.forEach((p) => (p.tags || []).forEach((t) => tagSet.add(t)));
    return Array.from(tagSet);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchesSearch = searchTerm
        ? p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          stripHtml(p.content).includes(searchTerm.toLowerCase())
        : true;
      const matchesCategory = activeCategory
        ? (p.tags || []).includes(activeCategory)
        : true;
      return matchesSearch && matchesCategory;
    });
  }, [posts, searchTerm, activeCategory]);

  return (
    <div>
      <div
        className="h-56 bg-cover bg-center flex items-end"
        style={{
          backgroundImage:
            "linear-gradient(rgba(27,31,59,0.3), rgba(27,31,59,0.8)), url('https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="px-6 pb-8 max-w-4xl mx-auto w-full">
          <h1 className="font-display text-4xl font-semibold text-paper">
            The Archive
          </h1>
          <p className="text-paper/70 mt-1">
            Every story we've published, all in one place.
          </p>
        </div>
      </div>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <CategoriesSection
        categories={categories}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
      />

      <section className="px-6 py-16 max-w-4xl mx-auto">
        {loading && (
          <>
            <PostCardSkeleton />
            <PostCardSkeleton />
            <PostCardSkeleton />
          </>
        )}
        {error && <p className="text-rust">{error}</p>}

        {!loading && !error && (
          <>
            <p className="font-mono text-xs text-ink/50 mb-6 uppercase tracking-wide">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "story" : "stories"}
            </p>
            {filteredPosts.length === 0 ? (
              <p className="text-ink/50">No posts match your search.</p>
            ) : (
              filteredPosts.map((post, i) => (
                <FadeIn key={post._id} className={`delay-${(i % 3) + 1}`}>
                  <PostCard post={post} horizontal />
                </FadeIn>
              ))
            )}
          </>
        )}
      </section>
    </div>
  );
}
