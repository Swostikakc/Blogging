import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-hairline px-6 py-10 mt-auto">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <Link to="/" className="font-display text-xl font-semibold text-ink">
          Storyline
        </Link>

        <div className="flex gap-6 font-mono text-xs text-ink/60">
          <Link to="/about" className="hover:text-mustard transition-colors">
            About
          </Link>
          <Link to="/contact" className="hover:text-mustard transition-colors">
            Contact
          </Link>
          <Link
            to="/newsletter"
            className="hover:text-mustard transition-colors"
          >
            Subscribe
          </Link>
          <Link to="/privacy" className="hover:text-mustard transition-colors">
            Privacy
          </Link>
          <Link to="/terms" className="hover:text-mustard transition-colors">
            Terms
          </Link>
        </div>

        <p className="font-mono text-xs text-ink/50">
          © {new Date().getFullYear()} Storyline
        </p>
      </div>
    </footer>
  );
}
