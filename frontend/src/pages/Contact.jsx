import { useState } from "react";
import FadeIn from "../components/FadeIn";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name} (${form.email})`,
    );
    window.location.href = `mailto:hello@storyline.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div>
      <div
        className="h-56 bg-cover bg-center flex items-end"
        style={{
          backgroundImage:
            "linear-gradient(rgba(27,31,59,0.3), rgba(27,31,59,0.8)), url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <h1 className="font-display text-4xl font-semibold text-paper px-6 pb-8 max-w-lg mx-auto w-full">
          Get in Touch
        </h1>
      </div>

      <FadeIn>
        <div className="max-w-lg mx-auto px-6 py-16">
          <p className="text-ink/60 mb-8">
            Questions, feedback, or just want to say hello? Send us a message.
          </p>

          {sent && (
            <p className="bg-green-50 text-green-700 text-sm p-3 rounded mb-6">
              Your email client should have opened with your message ready to
              send.
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full border border-hairline rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-mustard"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full border border-hairline rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-mustard"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="w-full border border-hairline rounded-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-mustard"
              />
            </div>
            <button
              type="submit"
              className="bg-ink text-paper px-6 py-3 rounded-sm font-mono text-sm hover:bg-mustard transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </FadeIn>
    </div>
  );
}
