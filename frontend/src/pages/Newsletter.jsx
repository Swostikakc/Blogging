import { useState } from "react";
import FadeIn from "../components/FadeIn";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <div>
      <div
        className="h-56 bg-cover bg-center flex items-end"
        style={{
          backgroundImage:
            "linear-gradient(rgba(27,31,59,0.3), rgba(27,31,59,0.8)), url('https://images.unsplash.com/photo-1596526131083-e8c633c948d2?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <h1 className="font-display text-4xl font-semibold text-paper px-6 pb-8 max-w-lg mx-auto w-full">
          Subscribe to Storyline
        </h1>
      </div>

      <FadeIn>
        <div className="max-w-lg mx-auto px-6 py-16 text-center">
          <p className="text-ink/60 mb-8">
            Get new stories delivered to your inbox. No spam, unsubscribe
            anytime.
          </p>

          {subscribed ? (
            <p className="bg-green-50 text-green-700 text-sm p-3 rounded">
              Thanks! You're on the list.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2 justify-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="border border-hairline rounded-sm px-4 py-3 flex-1 max-w-xs focus:outline-none focus:ring-2 focus:ring-mustard"
              />
              <button
                type="submit"
                className="bg-mustard text-paper px-6 py-3 rounded-sm font-mono text-sm hover:bg-ink transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </FadeIn>
    </div>
  );
}
