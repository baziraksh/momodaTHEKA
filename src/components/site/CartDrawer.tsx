import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export function CartDrawer() {
  const { open, setOpen, lines, setQty, remove, total, clear } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-primary/30 bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-primary/15 px-5 py-4">
              <h3 className="font-display text-xl font-extrabold text-primary text-glow">Your Cart</h3>
              <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-secondary">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {lines.length === 0 ? (
                <p className="mt-20 text-center text-sm text-muted-foreground">Your cart is empty. Time for some momos! 🥟</p>
              ) : (
                <ul className="space-y-3">
                  {lines.map(({ item, qty }) => (
                    <li key={item.id} className="flex gap-3 rounded-xl border border-primary/10 bg-background/40 p-3">
                      <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-primary">₹{item.price}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button onClick={() => setQty(item.id, qty - 1)} className="grid h-7 w-7 place-items-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{qty}</span>
                          <button onClick={() => setQty(item.id, qty + 1)} className="grid h-7 w-7 place-items-center rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <button onClick={() => remove(item.id)} className="self-start text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-primary/15 p-5">
                <div className="mb-3 flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-bold text-primary">₹{total}</span>
                </div>
                <button
                  onClick={() => {
                    toast.success("Order placed! We'll WhatsApp you shortly. 🥟");
                    clear();
                    setOpen(false);
                  }}
                  className="w-full rounded-full bg-gradient-primary py-3 font-display text-base font-extrabold uppercase tracking-wider text-primary-foreground neon-border transition hover:scale-[1.02]"
                >
                  Checkout · ₹{total}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}