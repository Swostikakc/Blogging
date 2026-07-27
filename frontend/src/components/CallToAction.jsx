import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function CallToAction() {
  const { user } = useAuth();
  if (user) return null; // don't pitch signup to logged-in users

  return (
    <section className="px-6 py-20 text-center border-t border-hairline">
      <h2 className="font-display text-3xl font-semibold mb-3">
        Have a story to tell?
      </h2>
      <p className="text-ink/60 mb-6">
        Join a community of writers who take their words seriously.
      </p>
      <Link
        to="/register"
        className="bg-mustard text-paper px-6 py-3 rounded-sm font-mono text-sm hover:bg-ink transition-colors"
      >
        Create Your Account
      </Link>
    </section>
  );
}
