import FadeIn from "./FadeIn";

const steps = [
  {
    number: "01",
    title: "Write",
    description:
      "Open the editor and write freely — headings, links, lists, all formatted the way you want.",
  },
  {
    number: "02",
    title: "Publish",
    description:
      "Save it as a draft while you refine it, then publish whenever you are ready to share it.",
  },
  {
    number: "03",
    title: "Get Read",
    description:
      "Your story appears on the homepage and archive, open for readers to discover and discuss.",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-6 py-20 max-w-5xl mx-auto">
      <FadeIn>
        <h2 className="font-display text-3xl font-semibold mb-2 text-center">
          How Storyline Works
        </h2>
        <p className="text-ink/60 text-center mb-12">
          From idea to published story in three simple steps.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <FadeIn key={step.number} className={`delay-${i + 1}`}>
            <div className="text-center md:text-left">
              <p className="font-display text-5xl font-semibold text-mustard/30 mb-2">
                {step.number}
              </p>
              <h3 className="font-display text-xl font-semibold mb-2">
                {step.title}
              </h3>
              <p className="text-ink/60 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
