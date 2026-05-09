import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import cartImg from "@/assets/momo-cart.jpeg";
import heroImg from "@/assets/momos-hero.jpg";
import { Flame, Heart, Sparkles, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Momo Da Theka" },
      { name: "description", content: "The story behind Momo Da Theka — a desi street food brand serving the hottest momos in town." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <div className="text-center">
        <p className="font-display text-sm font-bold uppercase tracking-wider text-accent">Our Story</p>
        <h1 className="mt-2 font-display text-5xl font-extrabold md:text-6xl">
          Born on the <span className="text-primary text-glow">streets</span>
        </h1>
      </div>

      <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
        <motion.img
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          src={cartImg}
          loading="lazy"
          alt="Momo Da Theka cart"
          className="rounded-3xl border border-primary/30 shadow-card"
        />
        <div>
          <h2 className="font-display text-3xl font-extrabold">From a tiny stall to a street legend</h2>
          <p className="mt-4 text-muted-foreground">
            Momo Da Theka started as a single, neon-lit yellow cart on a busy market corner. Built by hand and lit by glowing tube lights, it quickly became the favourite stop for foodies craving fresh, hot, and unapologetically desi momos.
          </p>
          <p className="mt-3 text-muted-foreground">
            Today, we serve over <span className="text-primary font-bold">10,000 momos</span> daily — same recipes, same energy, same iconic theka.
          </p>
        </div>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-4">
        {[
          { icon: Flame, t: "Made Fresh", d: "Steamed & fried fresh on every order." },
          { icon: Heart, t: "Desi Recipes", d: "Family masalas perfected over the years." },
          { icon: Sparkles, t: "Iconic Cart", d: "Our glowing yellow theka, made famous." },
          { icon: Users, t: "10K+ Fans", d: "A growing tribe of momo lovers." },
        ].map(({ icon: Icon, t, d }) => (
          <div key={t} className="glass rounded-2xl p-6 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-gradient-primary text-primary-foreground neon-border">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-extrabold">{t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 grid items-center gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-extrabold">Crafted with care, served with attitude</h2>
          <p className="mt-4 text-muted-foreground">
            Every momo is hand-folded, freshly steamed, and tossed in our signature in-house chutneys. Whether it's our melt-in-the-mouth paneer tikka or fiery tandoori, the goal is simple — make you smile after every bite.
          </p>
        </div>
        <img src={heroImg} loading="lazy" alt="Hot momos" className="rounded-3xl border border-primary/30 shadow-card" />
      </div>
    </section>
  );
}