import FadeIn from "../components/FadeIn";

export default function Privacy() {
  return (
    <div>
      <div
        className="h-56 bg-cover bg-center flex items-end"
        style={{
          backgroundImage:
            "linear-gradient(rgba(27,31,59,0.3), rgba(27,31,59,0.8)), url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <h1 className="font-display text-4xl font-semibold text-paper px-6 pb-8 max-w-2xl mx-auto w-full">
          Privacy Policy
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
                Information We Collect
              </h2>
              <p>
                When you register, we collect your name, email address, and a
                securely hashed password. We do not store your password in plain
                text.
              </p>
            </section>
          </FadeIn>

          <FadeIn>
            <section>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                How We Use Your Information
              </h2>
              <p>
                Your information is used solely to operate your account, display
                your name on posts and comments you author, and authenticate
                your login sessions.
              </p>
            </section>
          </FadeIn>

          <FadeIn>
            <section>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                Cookies & Local Storage
              </h2>
              <p>
                We store a login token in your browser's local storage to keep
                you signed in. We do not use third-party tracking cookies.
              </p>
            </section>
          </FadeIn>

          <FadeIn>
            <section>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                Data Sharing
              </h2>
              <p>
                We do not sell or share your personal information with third
                parties.
              </p>
            </section>
          </FadeIn>

          <FadeIn>
            <section>
              <h2 className="font-display text-xl font-semibold text-ink mb-2">
                Your Rights
              </h2>
              <p>
                You may request deletion of your account and associated data at
                any time by contacting us.
              </p>
            </section>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
