import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="relative px-6 py-32 text-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(27,31,59,0.75), rgba(27,31,59,0.85)), url('https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1600&auto=format&fit=crop')",
      }}
    >
      <p className="font-mono text-xs uppercase tracking-widest text-mustard mb-4 animate-fade-up">
        Stories, ideas, and everything in between
      </p>
      <h1 className="font-display text-5xl md:text-6xl font-semibold text-paper leading-tight max-w-3xl mx-auto animate-fade-up delay-1">
        Every story has a line worth following.
      </h1>
      <p className="text-paper/70 max-w-xl mx-auto mt-6 text-lg animate-fade-up delay-2">
        Welcome to Storyline — a quiet corner of the internet for people who
        still believe in the long-form word.
      </p>
      <div className="flex justify-center gap-4 mt-8 animate-fade-up delay-3">
        <Link
          to="/register"
          className=" bg-mustard text-paper px-6 py-3 rounded-sm font-mono text-sm hover:bg-paper hover:text-ink transition-colors"
        >
          Start Writing
        </Link>

        <Link
          to="/blog"
          className=" border border-paper/40 text-paper px-6 py-3 rounded-sm font-mono text-sm hover:bg-paper hover:text-ink transition-colors"
        >
          Browse Stories
        </Link>
      </div>
    </section>
  );
}
