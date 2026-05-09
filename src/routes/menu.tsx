import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { categories, menu } from "@/data/menu";
import { MomoCard } from "@/components/site/MomoCard";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Momo Da Theka" },
      { name: "description", content: "Explore our full momo menu — Veg, Paneer, Chicken, Fried & Tandoori varieties." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState<"All" | (typeof categories)[number]>("All");
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    return menu.filter((m) => {
      const inCat = active === "All" || m.category === active;
      const inQ = m.name.toLowerCase().includes(q.toLowerCase()) || m.description.toLowerCase().includes(q.toLowerCase());
      return inCat && inQ;
    });
  }, [active, q]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <div className="text-center">
        <p className="font-display text-sm font-bold uppercase tracking-wider text-accent">The Menu</p>
        <h1 className="mt-2 font-display text-5xl font-extrabold md:text-6xl">
          Pick your <span className="text-primary text-glow">momo</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">From classic steamed to fiery tandoori — every momo crafted with desi love.</p>
      </div>

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search momos..."
            className="w-full rounded-full border border-primary/20 bg-card px-11 py-3 text-sm outline-none focus:border-primary"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                active === c
                  ? "bg-gradient-primary text-primary-foreground neon-border"
                  : "border border-primary/20 bg-card text-foreground/80 hover:border-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => <MomoCard key={item.id} item={item} />)}
      </div>
      {items.length === 0 && (
        <p className="mt-20 text-center text-muted-foreground">No momos found. Try a different search!</p>
      )}
    </section>
  );
}