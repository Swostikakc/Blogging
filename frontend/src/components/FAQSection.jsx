import { useState } from "react";
import FadeIn from "./FadeIn";

const faqs = [
  {
    q: "Is it free to write on Storyline?",
    a: "Yes, completely free. Register an account and start writing immediately.",
  },
  {
    q: "Can I edit a post after publishing it?",
    a: "Yes, you can edit or unpublish any of your posts at any time from your Dashboard.",
  },
  {
    q: "Who can comment on posts?",
    a: "Any registered user can comment on published posts. You can delete your own comments at any time.",
  },
  {
    q: "Can I save a post without publishing it?",
    a: "Yes — every new post is saved as a draft first. You choose when to publish it from the post page.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="px-6 py-20 max-w-2xl mx-auto">
      <FadeIn>
        <h2 className="font-display text-3xl font-semibold mb-10 text-center">
          Frequently Asked Questions
        </h2>
      </FadeIn>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <FadeIn key={faq.q} className={`delay-${(i % 3) + 1}`}>
            <div className="border border-hairline rounded-sm overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-medium text-ink hover:bg-white transition-colors"
              >
                {faq.q}
                <span className="font-mono text-mustard text-lg">
                  {openIndex === i ? "−" : "+"}
                </span>
              </button>
              <div
                className={`px-5 overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-40 pb-4" : "max-h-0"
                }`}
              >
                <p className="text-ink/60 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
