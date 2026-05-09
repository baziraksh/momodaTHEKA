import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Momo Da Theka" },
      { name: "description", content: "Get in touch with Momo Da Theka. Visit our cart, order on WhatsApp, or send us a message." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <div className="text-center">
        <p className="font-display text-sm font-bold uppercase tracking-wider text-accent">Say Hello</p>
        <h1 className="mt-2 font-display text-5xl font-extrabold md:text-6xl">
          Get in <span className="text-primary text-glow">touch</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Drop by the theka, slide into our DMs, or place an order on WhatsApp.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-5">
        <div className="space-y-4 md:col-span-2">
          {[
            { icon: MapPin, t: "Visit Us", d: "Stall #7, Sector 14 Market" },
            { icon: Phone, t: "Call", d: "+91 98765 43210" },
            { icon: Mail, t: "Email", d: "hello@momodatheka.in" },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="glass flex items-start gap-4 rounded-2xl p-5">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wider text-accent">{t}</p>
                <p className="mt-1 font-semibold">{d}</p>
              </div>
            </div>
          ))}
          <a
            href="https://wa.me/919876543210?text=Hi%20Momo%20Da%20Theka!%20I%27d%20like%20to%20order."
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 font-display text-base font-extrabold uppercase tracking-wider text-primary-foreground neon-border animate-pulse-glow"
          >
            <MessageCircle className="h-5 w-5" /> Order on WhatsApp
          </a>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Message sent! We'll reply soon. 🥟");
            setForm({ name: "", email: "", message: "" });
          }}
          className="glass rounded-3xl p-6 md:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-primary/20 bg-background px-4 py-3 outline-none focus:border-primary"
            />
            <input
              required
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-primary/20 bg-background px-4 py-3 outline-none focus:border-primary"
            />
          </div>
          <textarea
            required
            rows={6}
            placeholder="Your message..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="mt-4 w-full rounded-xl border border-primary/20 bg-background px-4 py-3 outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-gradient-primary py-3.5 font-display text-base font-extrabold uppercase tracking-wider text-primary-foreground neon-border transition hover:scale-[1.01]"
          >
            Send Message
          </button>
        </form>
      </div>

      <div className="mt-16 overflow-hidden rounded-3xl border border-primary/20">
        <iframe
          title="Momo Da Theka location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.123!2d77.20902!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNSJF!5e0!3m2!1sen!2sin!4v1700000000000"
          width="100%"
          height="380"
          loading="lazy"
          style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
        />
      </div>
    </section>
  );
}