import FadeIn from "./FadeIn";

export default function Testimonial() {
  return (
    <section className="gradient-plum px-6 py-24 text-center relative overflow-hidden">
      <FadeIn>
        <svg
          width="40"
          height="32"
          viewBox="0 0 40 32"
          fill="none"
          className="mx-auto mb-6 text-mustard animate-fade-up"
        >
          <path
            d="M0 20C0 8.954 8.954 0 20 0v6c-3.314 0-6 2.686-6 6v2h6v16H0V20zM20 20c0-11.046 8.954-20 20-20v6c-3.314 0-6 2.686-6 6v2h6v16H20V20z"
            fill="currentColor"
            opacity="0.6"
          />
        </svg>
        <p className="font-display text-2xl md:text-3xl font-medium italic max-w-2xl mx-auto leading-snug text-paper">
          The best writing platforms get out of your way. Storyline feels like a
          notebook that happens to have an audience.
        </p>
        <p className="font-mono text-xs text-paper/50 mt-6 uppercase tracking-wide">
          — Early reader feedback
        </p>
      </FadeIn>
    </section>
  );
}
