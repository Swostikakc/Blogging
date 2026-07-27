import { useEffect, useState, useMemo } from "react";
import api from "../services/api";
import Hero from "../components/Hero";
import FeaturedPosts from "../components/FeaturedPosts";
import AuthorSpotlight from "../components/AuthorSpotlight";
import CallToAction from "../components/CallToAction";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const featured = useMemo(() => posts.slice(0, 3), [posts]);

  const authorSpotlight = useMemo(() => {
    if (posts.length === 0) return null;
    const counts = {};
    posts.forEach((p) => {
      const id = p.author?._id;
      if (!id) return;
      counts[id] = counts[id] || { author: p.author, count: 0, latest: p };
      counts[id].count += 1;
      if (new Date(p.createdAt) > new Date(counts[id].latest.createdAt)) {
        counts[id].latest = p;
      }
    });
    return Object.values(counts).sort((a, b) => b.count - a.count)[0] || null;
  }, [posts]);

  if (loading) {
    return <p className="text-center py-20 text-ink/50">Loading...</p>;
  }

  if (error) {
    return <p className="text-center py-20 text-rust">{error}</p>;
  }

  return (
    <div>
      <Hero />
      <FeaturedPosts posts={featured} />
      {authorSpotlight && (
        <AuthorSpotlight
          author={authorSpotlight.author}
          postCount={authorSpotlight.count}
          latestPost={authorSpotlight.latest}
        />
      )}
      <CallToAction />
    </div>
  );
}
