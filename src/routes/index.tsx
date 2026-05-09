import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Star, Truck, Clock } from "lucide-react";
import heroImg from "@/assets/momos-hero.jpg";
import cartImg from "@/assets/momo-cart.jpeg";
import { menu } from "@/data/menu";
import { MomoCard } from "@/components/site/MomoCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Momo Da Theka — Hot & Fresh Street Style Momos" },
      { name: "description", content: "Order hot, fresh, desi-style momos. Veg, paneer, chicken, fried & tandoori momos delivered fast." },
    ],
  }),
  component: Index,
});

const reviews = [
  { name: "Aarav S.", text: "Best momos in town! That tandoori variety is fire. 🔥", rating: 5 },
  { name: "Priya K.", text: "Desi tadka in every bite. The cart looks straight out of a dream.", rating: 5 },
  { name: "Rohit M.", text: "Cheese paneer momo is a must-try. Order karo, pachhtao mat!", rating: 5 },
  { name: "Sneha T.", text: "Fast delivery, hot & fresh. My weekly fix now.", rating: 5 },
  { name: "Vikram J.", text: "Schezwan momos slap so hard. 10/10 would recommend.", rating: 5 },
];

function Index() {
  const featured = menu.filter((m) => m.bestseller);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-60"
          style={{ background: "var(--gradient-glow)" }}
        />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary"
            >
              <Flame className="h-3 w-3" /> Street Food Legends
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-5 font-display text-5xl font-extrabold leading-[0.95] md:text-7xl"
            >
              Hot &amp; Fresh{" "}
              <span className="text-primary text-glow">MOMO</span>{" "}
              <span className="text-accent text-glow">DA THEKA</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-5 max-w-lg text-lg text-muted-foreground"
            >
              Street style momos with desi taste. Steamed, fried, tandoori — har bite mein ek kahani.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 font-display text-base font-extrabold uppercase tracking-wider text-primary-foreground neon-border animate-pulse-glow"
              >
                Order Now <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full border-2 border-primary/40 bg-card/50 px-7 py-3.5 font-display text-base font-extrabold uppercase tracking-wider text-primary transition hover:bg-primary/10"
              >
                Explore Menu
              </Link>
            </motion.div>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                { icon: Truck, label: "Fast Delivery" },
                { icon: Flame, label: "Always Fresh" },
                { icon: Star, label: "5★ Loved" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="glass rounded-xl p-3 text-center">
                  <Icon className="mx-auto h-5 w-5 text-primary" />
                  <p className="mt-1 text-xs font-semibold">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-primary opacity-30 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 neon-border">
              <img src={heroImg} alt="Steaming hot momos" width={1536} height={1024} className="w-full object-cover" />
            </div>
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 hidden glass rounded-2xl p-4 md:block"
            >
              <p className="font-display text-2xl font-extrabold text-primary text-glow">10K+</p>
              <p className="text-xs text-muted-foreground">Momos served daily</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -right-2 top-6 hidden glass rounded-2xl px-4 py-3 md:block"
            >
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-1 text-xs font-semibold">Rated 4.9/5</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-primary/20 bg-gradient-primary py-3 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap font-display text-2xl font-extrabold uppercase tracking-wider text-primary-foreground">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-12 px-6">
              {["🥟 Steamed", "🌶️ Spicy", "🔥 Tandoori", "🧀 Cheesy", "💛 Desi Taste", "⚡ Fast Delivery"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-accent">Crowd Favourites</p>
            <h2 className="mt-2 font-display text-4xl font-extrabold md:text-5xl">Bestseller Momos</h2>
          </div>
          <Link to="/menu" className="hidden items-center gap-2 text-sm font-bold text-primary hover:text-glow md:inline-flex">
            See full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item) => <MomoCard key={item.id} item={item} />)}
        </div>
      </section>

      {/* CART STORY */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-accent/20 blur-3xl" />
            <img src={cartImg} alt="Momo Da Theka cart" loading="lazy" className="relative rounded-[2rem] border border-primary/30 shadow-card" />
          </motion.div>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-accent">Our Theka</p>
            <h2 className="mt-2 font-display text-4xl font-extrabold md:text-5xl">
              Where the <span className="text-primary text-glow">magic</span> happens
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our glowing yellow cart is a street-food landmark — handcrafted, neon-lit, and built to serve thousands of momos every single day. Stop by, soak in the vibes, and grab a piping hot plate.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Clock, t: "Open Daily 4–11 PM" },
                { icon: Flame, t: "Fresh on Order" },
                { icon: Truck, t: "30-min Delivery" },
                { icon: Star, t: "Loved by 10K+ fans" },
              ].map(({ icon: Icon, t }) => (
                <div key={t} className="glass flex items-center gap-3 rounded-xl px-4 py-3">
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="text-sm font-semibold">{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS MARQUEE */}
      <section className="overflow-hidden py-16">
        <div className="mx-auto mb-8 max-w-7xl px-4 md:px-8">
          <p className="font-display text-sm font-bold uppercase tracking-wider text-accent">Word on the Street</p>
          <h2 className="mt-2 font-display text-4xl font-extrabold md:text-5xl">Customers can't stop raving</h2>
        </div>
        <div className="flex animate-marquee gap-5 whitespace-nowrap">
          {[...reviews, ...reviews].map((r, i) => (
            <div key={i} className="glass w-80 shrink-0 whitespace-normal rounded-2xl p-5">
              <div className="flex gap-1 text-primary">
                {Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-3 text-sm text-foreground/90">"{r.text}"</p>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-accent">— {r.name}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
