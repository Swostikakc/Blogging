import FadeIn from "../components/FadeIn";

export default function About() {
  return (
    <div>
      <div
        className="h-64 bg-cover bg-center flex items-end"
        style={{
          backgroundImage:
            "linear-gradient(rgba(27,31,59,0.3), rgba(27,31,59,0.8)), url('https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <h1 className="font-display text-4xl font-semibold text-paper px-6 pb-8 max-w-2xl mx-auto w-full">
          About Storyline
        </h1>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-16">
        <FadeIn>
          <p className="text-ink/70 leading-relaxed mb-6">
            Storyline started as a simple idea: the internet has plenty of room
            for quick takes and hot takes, but not enough room for writing that
            takes its time. This is a place for essays, stories, and ideas that
            deserve more than a scroll-past.
          </p>
        </FadeIn>

        <FadeIn>
          <h2 className="font-display text-2xl font-semibold mt-10 mb-4">
            Our Mission
          </h2>
          <p className="text-ink/70 leading-relaxed mb-6">
            We believe good writing changes how people think. Our mission is to
            give writers a clean, distraction-free space to publish long-form
            work, and give readers a place to actually sit with ideas.
          </p>
        </FadeIn>

        <FadeIn>
          <h2 className="font-display text-2xl font-semibold mt-10 mb-4">
            Who's Behind This
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Storyline is built and maintained independently. Every post on this
            platform is written by real people in our community — no
            algorithm-optimized content, no clickbait, just writing worth
            reading.
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
