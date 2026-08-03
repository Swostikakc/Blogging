import { useEffect, useState, useMemo } from "react";
import api from "../services/api";
import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import HowItWorks from "../components/HowItWorks";
import FeaturedPosts from "../components/FeaturedPosts";
import PopularTopics from "../components/PopularTopics";
import RecentActivity from "../components/RecentActivity";
import Testimonial from "../components/Testimonial";
import FAQSection from "../components/FAQSection";
import CallToAction from "../components/CallToAction";
import PostCardSkeleton from "../components/PostCardSkeleton";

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

  const authorCount = useMemo(() => {
    const ids = new Set(posts.map((p) => p.author?._id).filter(Boolean));
    return ids.size;
  }, [posts]);

  const topicCount = useMemo(() => {
    const tagSet = new Set();
    posts.forEach((p) => (p.tags || []).forEach((t) => tagSet.add(t)));
    return tagSet.size;
  }, [posts]);

  if (error) {
    return <p className="text-center py-20 text-rust">{error}</p>;
  }

  return (
    <div>
      <Hero />

      {loading ? (
        <div className="max-w-2xl mx-auto px-6 py-16">
          <PostCardSkeleton />
          <PostCardSkeleton />
        </div>
      ) : (
        <>
          <StatsBar
            postCount={posts.length}
            authorCount={authorCount}
            topicCount={topicCount}
          />
          <HowItWorks />
          <FeaturedPosts posts={featured} />
          <PopularTopics posts={posts} />
          <RecentActivity posts={featured} />
          <Testimonial />
          <FAQSection />
          <CallToAction />
        </>
      )}
    </div>
  );
}
