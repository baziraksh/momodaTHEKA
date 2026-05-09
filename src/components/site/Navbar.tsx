import { Link, useLocation } from "@tanstack/react-router";
import { ShoppingBag, Menu, X, Flame } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const { count, setOpen } = useCart();
  const [mobile, setMobile] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 glass border-b border-primary/20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-2 font-display">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-primary-foreground neon-border">
            <Flame className="h-5 w-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-primary text-glow md:text-xl">
            MOMO <span className="text-accent">DA THEKA</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active ? "text-primary" : "text-foreground/80 hover:text-primary"
                }`}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="navdot"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/10 ring-1 ring-primary/40"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            className="relative grid h-11 w-11 place-items-center rounded-full bg-secondary/80 text-primary transition hover:bg-primary hover:text-primary-foreground"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground animate-pulse-glow">
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobile((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full bg-secondary/80 text-primary md:hidden"
            aria-label="Menu"
          >
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-primary/15 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobile(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-foreground/90 hover:bg-primary/10 hover:text-primary"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}