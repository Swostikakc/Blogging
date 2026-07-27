import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(name, email, password);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] grid md:grid-cols-2">
      <div
        className="hidden md:block bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(27,31,59,0.4), rgba(27,31,59,0.75)), url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200&auto=format&fit=crop')",
        }}
      >
        <div className="h-full flex items-end p-10">
          <p className="font-display text-3xl text-paper leading-tight">
            Join a community of writers.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-16 animate-fade-up">
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <h2 className="font-display text-3xl font-semibold mb-6">
            Create Account
          </h2>

          {error && (
            <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">
              {error}
            </p>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-hairline rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-mustard"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-hairline rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-mustard"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full border border-hairline rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-mustard"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink text-paper py-3 rounded-sm font-mono text-sm hover:bg-mustard transition-colors disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Register"}
          </button>

          <p className="text-sm text-center mt-4 text-ink/60">
            Already have an account?{" "}
            <Link to="/login" className="text-mustard hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
