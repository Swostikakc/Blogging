import { Link } from "react-router-dom";
import { useState } from "react";

function SocialIcon({ path }) {
  return (
    <a className="w-9 h-9 rounded-full border border-hairline flex items-center justify-center text-ink/50 hover:text-mustard hover:border-mustard transition-colors">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d={path} />
      </svg>
    </a>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-hairline bg-white">
      <div className="max-w-5xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand + social */}
        <div className="md:col-span-4">
          <Link to="/" className="font-display text-2xl font-semibold text-ink">
            Storyline
          </Link>
          <p className="text-ink/50 text-sm mt-3 leading-relaxed max-w-xs">
            A quiet corner of the internet for people who still believe in the
            long-form word.
          </p>
          <div className="flex gap-3 mt-5">
            <SocialIcon path="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.49-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 01-1.93.07 4.28 4.28 0 004 2.98 8.521 8.521 0 01-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
            <SocialIcon path="M20 3H4a1 1 0 00-1 1v16a1 1 0 001 1h8.615v-6.96h-2.343v-2.72h2.343V9.31c0-2.325 1.42-3.594 3.5-3.594.699-.002 1.399.034 2.095.107v2.42h-1.435c-1.128 0-1.348.538-1.348 1.325v1.735h2.697l-.35 2.72h-2.348V21H20a1 1 0 001-1V4a1 1 0 00-1-1z" />
            <SocialIcon path="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 011.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 01-1.153 1.772 4.915 4.915 0 01-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 01-1.772-1.153 4.904 4.904 0 01-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.065.217-1.79.465-2.428a4.88 4.88 0 011.153-1.772A4.897 4.897 0 015.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2z" />
          </div>
        </div>

        {/* Explore */}
        <div className="md:col-span-2">
          <p className="font-mono text-xs uppercase tracking-wide text-ink/40 mb-3">
            Explore
          </p>
          <div className="flex flex-col gap-2 text-sm">
            <Link
              to="/"
              className="text-ink/70 hover:text-mustard transition-colors"
            >
              Home
            </Link>
            <Link
              to="/blog"
              className="text-ink/70 hover:text-mustard transition-colors"
            >
              Blog
            </Link>
            <Link
              to="/about"
              className="text-ink/70 hover:text-mustard transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-ink/70 hover:text-mustard transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Legal */}
        <div className="md:col-span-2">
          <p className="font-mono text-xs uppercase tracking-wide text-ink/40 mb-3">
            Legal
          </p>
          <div className="flex flex-col gap-2 text-sm">
            <Link
              to="/privacy"
              className="text-ink/70 hover:text-mustard transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-ink/70 hover:text-mustard transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>

        {/* Newsletter mini-signup */}
        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-wide text-ink/40 mb-3">
            Stay in the loop
          </p>
          <p className="text-ink/60 text-sm mb-4">
            New stories, straight to your inbox. No spam.
          </p>

          {subscribed ? (
            <p className="text-mustard text-sm font-medium">
              Thanks — you're subscribed!
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 min-w-0 border border-hairline rounded-sm px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-mustard"
              />
              <button
                type="submit"
                className="bg-ink text-paper px-4 py-2 rounded-sm text-sm font-mono hover:bg-mustard transition-colors shrink-0"
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="font-mono text-xs text-ink/40">
            © {new Date().getFullYear()} Storyline. All rights reserved.
          </p>
          <p className="font-mono text-xs text-ink/40">
            Built with the MERN stack.
          </p>
        </div>
      </div>
    </footer>
  );
}
