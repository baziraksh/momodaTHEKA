import { motion } from "framer-motion";
import { Plus, Flame } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export function MomoCard({ item }: { item: MenuItem }) {
  const { add } = useCart();
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-primary/15 bg-card transition-shadow hover:shadow-[0_20px_60px_-15px_oklch(0.85_0.18_90/0.4)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          {item.bestseller && (
            <span className="rounded-full bg-gradient-primary px-2.5 py-1 text-[10px] font-bold uppercase text-primary-foreground">
              Bestseller
            </span>
          )}
          {item.spicy && (
            <span className="flex items-center gap-1 rounded-full bg-destructive/90 px-2.5 py-1 text-[10px] font-bold uppercase text-destructive-foreground">
              <Flame className="h-3 w-3" /> Spicy
            </span>
          )}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-extrabold leading-tight">{item.name}</h3>
          <span className="font-display text-xl font-extrabold text-primary text-glow">₹{item.price}</span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{item.description}</p>
        <button
          onClick={() => {
            add(item);
            toast.success(`${item.name} added!`);
          }}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary py-2.5 text-sm font-bold text-primary transition hover:bg-gradient-primary hover:text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> Add to Cart
        </button>
      </div>
    </motion.article>
  );
}