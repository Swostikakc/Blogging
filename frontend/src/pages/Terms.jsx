import FadeIn from "../components/FadeIn";

export default function Terms() {
  return (
    <div>
      <div
        className="h-56 bg-cover bg-center flex items-end"
        style={{
          backgroundImage:
            "linear-gradient(rgba(27,31,59,0.3), rgba(27,31,59,0.8)), url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <h1 className="font-display text-4xl font-semibold text-paper px-6 pb-8 max-w-2xl mx-auto w-full">
          Terms of Service
        </h1>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-16">
        <p className="text-ink/50 text-sm mb-8 font-mono">
          Last updated: {new Date().toLocaleDateString()}
        </p>

        <div className="space-y-6 text-ink/70 leading-relaxed">
          <FadeIn>
            <section>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                Acceptance of Terms
              </h2>
              <p>
                By creating an account and using this platform, you agree to
                these terms of service.
              </p>
            </section>
          </FadeIn>

          <FadeIn>
            <section>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                Content Ownership
              </h2>
              <p>
                You retain ownership of any content you publish. By posting, you
                grant this platform a license to display your content publicly.
              </p>
            </section>
          </FadeIn>

          <FadeIn>
            <section>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                Acceptable Use
              </h2>
              <p>
                You agree not to post content that is illegal, harassing,
                defamatory, or infringes on others' rights. We reserve the right
                to remove content that violates these terms.
              </p>
            </section>
          </FadeIn>

          <FadeIn>
            <section>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                Account Termination
              </h2>
              <p>
                We reserve the right to suspend or terminate accounts that
                violate these terms.
              </p>
            </section>
          </FadeIn>

          <FadeIn>
            <section>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                Limitation of Liability
              </h2>
              <p>
                This platform is provided "as is" without warranties of any
                kind.
              </p>
            </section>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
